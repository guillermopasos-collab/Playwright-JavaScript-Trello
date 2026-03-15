import test from "playwright/test";
import { LoginPage } from "../../pages/login.page";
import { ENV } from "../../utils/env";

test('authenticate', async({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLogin();
    await loginPage.userLogin(ENV.trelloUser, ENV.trelloPassword);


    // Manually enter the code when Atlassian promts for it.
    await page.pause();

    await page.context().storageState({
        path: 'auth/user.json'
    });
});