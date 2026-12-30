
import { $ } from '@wdio/globals';
import BasePage from '../base.page';

class AppPage extends BasePage {

    // Locate the Products heading
    get productsHeading() {
        return $('~Products');
    }

    // Locate the Sauce Labs Backpack product
    get backpackProduct() {
        return $('~Sauce Labs Backpack');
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

}

export default new AppPage();
