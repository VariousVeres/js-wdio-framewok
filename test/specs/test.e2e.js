const { expect, browser } = require('@wdio/globals')
const MainPage = require('../pageobjects/main.page.js')



describe('My Login application', () => {
    it('should login with valid credentials', async () => {
        await browser.maximizeWindow();
        await MainPage.open();
        await MainPage.login('VariousVeres', 'azAZ09@-')        
        const btn = await MainPage.logoutButton;
        console.log(await btn.getText());
        await expect(btn).toHaveText("Log out");
        })
})

