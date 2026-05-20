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
            height: 769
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
                x: 63.79998779296875,
                y: 30.199981689453125,
              },
            });
    }
    {
        const targetPage = page;
        await targetPage.waitForFunction(
            () => !document.body.innerText.includes('Digital Consent Form'),
            { timeout }
        );
    }

    await browser.close();

})().catch(err => {
    console.error(err);
    process.exit(1);
});
