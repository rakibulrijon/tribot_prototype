const puppeteer = require('puppeteer'); // v23.0.0 or later

(async () => {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    const timeout = 5000;
    page.setDefaultTimeout(timeout);

    {
        const targetPage = page;
        await targetPage.setViewport({
            width: 966,
            height: 825
        })
    }
    {
        const targetPage = page;
        await targetPage.goto('http://localhost:5174/');
    }
    {
        const targetPage = page;
        await puppeteer.Locator.race([
            targetPage.locator('::-p-aria(Yes, I Consent)'),
            targetPage.locator('button.bg-green-500'),
            targetPage.locator('::-p-xpath(//*[@id=\\"root\\"]/div/div[4]/div/div[2]/button[1])'),
            targetPage.locator(':scope >>> button.bg-green-500'),
            targetPage.locator('::-p-text(Yes, I Consent)')
        ])
            .setTimeout(timeout)
            .click({
              offset: {
                x: 88.79998779296875,
                y: 31.199981689453125,
              },
            });
    }
    {
        const targetPage = page;
        await puppeteer.Locator.race([
            targetPage.locator('::-p-aria(Human Interpreter) >>>> ::-p-aria([role=\\"generic\\"])'),
            targetPage.locator('button.relative > div'),
            targetPage.locator('::-p-xpath(//*[@id=\\"root\\"]/div/div[2]/div/div/button[2]/div)'),
            targetPage.locator(':scope >>> button.relative > div'),
            targetPage.locator('::-p-text(Human Interpreter)')
        ])
            .setTimeout(timeout)
            .click({
              offset: {
                x: 56.80000305175781,
                y: 7.399993896484375,
              },
            });
    }
    {
        const targetPage = page;
        await puppeteer.Locator.race([
            targetPage.locator('::-p-aria(Connect to Human Interpreter \\(02 8738 6088\\)) >>>> ::-p-aria([role=\\"generic\\"])'),
            targetPage.locator('div.flex-1 button > div'),
            targetPage.locator('::-p-xpath(//*[@id=\\"root\\"]/div/div[3]/div/div/div/div/button/div)'),
            targetPage.locator(':scope >>> div.flex-1 button > div'),
            targetPage.locator('::-p-text(Connect to Human)')
        ])
            .setTimeout(timeout)
            .click({
              offset: {
                x: 334,
                y: 2,
              },
            });
        await targetPage.waitForFunction(
            () => document.body.innerText.includes('Connected to Interpreter Services'),
            { timeout: 10000 }
        );
    }

    await browser.close();

})().catch(err => {
    console.error(err);
    process.exit(1);
});
