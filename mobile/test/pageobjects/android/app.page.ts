
import { $, $$ } from '@wdio/globals';
import BasePage from '../base.page';

class AppPage extends BasePage {

    // Locate the Products heading
    get productsHeading() {
        return $('android=new UiSelector().text("Products")');
    }

    // Locate the Sauce Labs Backpack product
    get backpackProduct() {
        return $('android=new UiSelector().text("Sauce Labs Backpack")');
    }

    // Get backpack price
    get backpackPrice() {
        return $('id=com.saucelabs.mydemoapp.android:id/priceTV');
    }

    // Get the Backpack price text
    async getBackpackPriceText() {
        const prices = await $$(
            'id=com.saucelabs.mydemoapp.android:id/priceTV'
        );

        await this.waitForElement(prices[0]);

        return await prices[0].getText();
    }

    // Wait for the Products screen
    async waitForProductsScreen() {
        await this.waitForElement(this.productsHeading);
    }

    // Check whether the Products screen is displayed
    async isProductsScreenDisplayed() {
        return await this.isElementDisplayed(this.productsHeading);
    }

    // Check whether the Backpack product is displayed
    async isBackpackProductDisplayed() {
        await this.waitForElement(this.backpackProduct);

        return await this.isElementDisplayed(this.backpackProduct);
    }

    // Check whether a product is displayed
    async isProductDisplayed(productName: string) {
        const product = $(
            `android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().text("${productName}"))`
        );

        await this.waitForElement(product, 15000);

        return await this.isElementDisplayed(product);
    }

}

export default new AppPage();
