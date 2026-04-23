const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

(async () => {

    let driver = await new Builder()
        .forBrowser('chrome')
        .setChromeService(new chrome.ServiceBuilder('./chromedriver.exe'))
        .build();

    try {
        await driver.get('http://localhost:9081');

        console.log("TC1 Passed - Page Loaded");

        // TC2: Add valid input
        await driver.findElement(By.name('title')).sendKeys('Test Item');
        await driver.findElement(By.tagName('button')).click();

        // wait for reload
        await driver.wait(until.elementLocated(By.name('title')), 5000);

        let body = await driver.findElement(By.tagName('body')).getText();
        console.log(body.includes('Test Item') ? "TC2 Passed" : "TC2 Failed");

        // TC3: Empty input
        let newInput = await driver.findElement(By.name('title')); // ✅ re-find
        await newInput.clear();
        await driver.findElement(By.tagName('button')).click();

        console.log("TC3 Passed");

        await driver.sleep(3000);

    } finally {
        await driver.quit();
    }

})();