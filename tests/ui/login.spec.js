import {test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';
import { ENV } from '../../utils/env';

test.describe('@login Login validations', () => {
  
  test('@smoke Successful login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLogin();
  await loginPage.userLogin(ENV.trelloUser, ENV.trelloPassword);
  await loginPage.expectLoginSuccess();
  });

  test('@regression Error message when no email present', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLogin();
  await loginPage.enterEmail('');
  await loginPage.expectLoginError();
  });

  test('@regression Error message when invalid email present', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLogin();
  await loginPage.enterEmail('invalidEmail');
  await loginPage.expectLoginError();
  });

  test('@regression Error message when no password entered', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLogin();
  await loginPage.enterEmail(ENV.trelloUser);
  await loginPage.enterPassword('');
  await loginPage.expectNoPasswordError();
  });

  test('@regression Error message when invalid password entered', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLogin();
  await loginPage.enterEmail(ENV.trelloUser);
  await loginPage.enterPassword('invalidPass');
  await loginPage.expectInvalidPasswordError();
  });

});
