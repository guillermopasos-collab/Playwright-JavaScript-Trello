import {expect} from '@playwright/test';

export class LoginPage{
    constructor(page){
        this.page = page;

        // ====== URL ====== //
        this.url = '/login';
        this.emailInput = page.getByPlaceholder('Enter your email');
        this.continueButton = page.getByRole('button', {name: /continue/i});
        this.passwordInput = page.getByPlaceholder(/enter password/i); // Locator using regex | i means it is not case sensitive.
        this.logInButton = page.getByTestId(/login-submit-idf-testid/);
        this.emailErrorMsg = page.locator('#username-uid1-error');
        this.noPasswordError = page.getByTestId(/password-error-idf-testid/);
        this.invalidPasswordError = page.getByTestId(/form-error--content/);
    }

    // ====== Navigation ====== //

    async navigateToLogin(){
        await this.page.goto(this.url);
    }

    // ====== Actions ====== //

    async userLogin(email, password){
        await this.navigateToLogin();
        await this.enterEmail(email);
        await this.enterPassword(password);
    }


    async enterEmail(email){
        await this.emailInput.waitFor({state: 'visible' });
        await this.emailInput.fill(email);
        await this.continueButton.click();
    }

    async enterPassword(password){
        await this.passwordInput.waitFor({state: 'visible'});
        await this.passwordInput.fill(password);
        await this.logInButton.click();
    }

    // ====== Assertions ====== //

    async expectLoginSuccess(){
        await expect(this.page).toHaveURL(/boards/);
    }

    async expectLoginError(){
        await expect(this.emailErrorMsg).toBeVisible();
    }

    async expectNoPasswordError(){
        await expect(this.noPasswordError).toBeVisible();
    }

    async expectInvalidPasswordError(){
        await expect(this.invalidPasswordError).toBeVisible();
    }
    
}
