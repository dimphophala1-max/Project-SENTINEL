
import { browser, expect } from '@wdio/globals';
import AppPage from '../pageobjects/android/app.page';

describe('URG Mobile App - Launch', () => {

    it('should launch the mobile application successfully', async () => {

        const currentPackage = await browser.getCurrentPackage();

        await expect(currentPackage).toBe(
            'com.saucelabs.mydemoapp.android'
        );

    });

    it('should display the Products screen', async () => {
        console.log(await browser.getPageSource());

        await AppPage.waitForProductsScreen();

        const isDisplayed = await AppPage.isProductsScreenDisplayed();

        await expect(isDisplayed).toBe(true);

    });

    it('should display the Sauce Labs Backpack product', async () => {

        const isDisplayed = await AppPage.isBackpackProductDisplayed();

        await expect(isDisplayed).toBe(true);

    });

    it('should display the correct price for the Sauce Labs Backpack', async () => {
        const price = await AppPage.getBackpackPriceText();

        expect(price).toBe('$ 29.99');
    });

    it('should display the Sauce Labs Bike Light product', async () => {
        expect(
            await AppPage.isProductDisplayed('Sauce Labs Bike Light')
        ).toBe(true);
    });

    it('should display the Sauce Labs Bolt T-Shirt product', async () => {
        expect(
            await AppPage.isProductDisplayed('Sauce Labs Bolt T-Shirt')
        ).toBe(true);
    });

    it('should display the Sauce Labs Fleece Jacket product', async () => {
        expect(
            await AppPage.isProductDisplayed('Sauce Labs Fleece Jacket')
        ).toBe(true);
    });

    it('should display the Sauce Labs Onesie product', async () => {
        expect(
            await AppPage.isProductDisplayed('Sauce Labs Onesie')
        ).toBe(true);
    });

    it('should display the Test.allTheThings() T-Shirt product', async () => {
        expect(
            await AppPage.isProductDisplayed('Test.allTheThings() T-Shirt')
        ).toBe(true);
    });

    it('should display the Sauce Labs Backpack product in the catalogue', async () => {
        expect(
            await AppPage.isProductDisplayed('Sauce Labs Backpack')
        ).toBe(true);
    });

});
