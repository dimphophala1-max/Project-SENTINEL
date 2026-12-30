import { $, $$ } from '@wdio/globals';

class AppPage {

    // Locate the Products heading
    get productsHeading() {
        return $('android=new UiSelector().text("Products")');
    }

    // Locate the Sauce Labs Backpack product
    get backpackProduct() {
        return $('android=new UiSelector().text("Sauce Labs Backpack")');
    }


   //Get backpack price
   get backpackPrice() {
       return $('id=com.saucelabs.mydemoapp.android:id/priceTV');
   }

    // Get the Backpack price text
    async getBackpackPriceText() {
        const prices = await $$(
            'id=com.saucelabs.mydemoapp.android:id/priceTV'
        );

        await prices[0].waitForDisplayed({
            timeout: 10000
        });

        return await prices[0].getText();
    }

    // Wait for the Products screen
    async waitForProductsScreen() {
        await this.productsHeading.waitForDisplayed({
            timeout: 10000
        });
    }

    // Check whether the Products screen is displayed
    async isProductsScreenDisplayed() {
        return await this.productsHeading.isDisplayed();
    }

    // Check whether the Backpack product is displayed
    async isBackpackProductDisplayed() {
        await this.backpackProduct.waitForDisplayed({
            timeout: 10000
        });

        return await this.backpackProduct.isDisplayed();
    }

    // Check whether a product is displayed
    async isProductDisplayed(productName: string) {
        const product = $(
            `android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().text("${productName}"))`
        );

        await product.waitForDisplayed({
            timeout: 15000
        });

        return await product.isDisplayed();
    }

}

export default new AppPage();
