import { test, expect } from "@playwright/test";

test.describe("Pulpit tests", () => {
  test("Correct payment test", async ({ page }) => {
    await page.goto("https://demo-bank.vercel.app/");
    await page.getByTestId("login-input").fill("placehol");
    await page.getByTestId("password-input").fill("placehol");
    await page.getByTestId("login-button").click();

    await page.locator("#widget_1_transfer_receiver").selectOption("2");
    await page.locator("#widget_1_transfer_amount").fill("120");
    await page.locator("#widget_1_transfer_title").fill("zwrot");
    await page.getByRole("button", { name: "wykonaj" }).click();

    await expect(page.locator("#show_messages")).toHaveText(
      "Przelew wykonany! Chuck Demobankowy - 120,00PLN - zwrot",
    );
  });

  test("Successful mobile top-up", async ({ page }) => {
    await page.goto("https://demo-bank.vercel.app/");
    await page.getByTestId("login-input").fill("placehol");
    await page.getByTestId("password-input").fill("placehol");
    await page.getByTestId("login-button").click();

    await page.locator("#widget_1_topup_receiver").selectOption("500 xxx xxx");
    await page.locator("#widget_1_topup_amount").fill("50");
    await page.getByRole("checkbox", { name: "zapoznałem się z regulaminem" }).check();
    await page.getByRole("button", { name: "doładuj telefon" }).click();

    await expect(page.locator("#show_messages")).toHaveText(
      "Doładowanie wykonane! 50,00PLN na numer 500 xxx xxx",
    );
  });
});
