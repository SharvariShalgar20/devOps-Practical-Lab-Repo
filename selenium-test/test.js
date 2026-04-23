const { Builder, By } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

(async function testAddition() {

    let service = new chrome.ServiceBuilder('./chromedriver.exe');

    let driver = await new Builder()
        .forBrowser('chrome')
        .setChromeService(service)
        .build();

    try {
        await driver.get('file://' + __dirname + '/index.html');

        await driver.findElement(By.id('num1')).sendKeys('5');
        await driver.sleep(1000);

        await driver.findElement(By.id('num2')).sendKeys('3');
        await driver.sleep(1000);

        await driver.findElement(By.tagName('button')).click();
        await driver.sleep(3000);

        let result = await driver.findElement(By.id('result')).getText();

        console.log("Output:", result);

        if (result.includes('8')) {
            console.log("✅ Test Passed");
        } else {
            console.log("❌ Test Failed");
        }

        await driver.sleep(5000);

    } finally {
        await driver.quit();
    }

})();