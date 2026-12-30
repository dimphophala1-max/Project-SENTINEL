
type DisplayableElement = {
    waitForDisplayed(options?: { timeout?: number }): Promise<unknown>;
    isDisplayed(): Promise<boolean>;
};

class BasePage {

    // Wait for an element to become visible
    protected async waitForElement(
        element: DisplayableElement,
        timeout: number = 10000
    ) {
        await element.waitForDisplayed({ timeout });
    }

    // Check whether an element is visible
    protected async isElementDisplayed(
        element: DisplayableElement
    ) {
        return await element.isDisplayed();
    }

}

export default BasePage;

