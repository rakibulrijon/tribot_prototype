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
                x: 96.79998779296875,
                y: 2.199981689453125,
              },
            });
    }
    {
        const targetPage = page;
        await puppeteer.Locator.race([
            targetPage.locator('select'),
            targetPage.locator('::-p-xpath(//*[@id=\\"root\\"]/div/div[3]/div[2]/div/div[1]/div[1]/select)'),
            targetPage.locator(':scope >>> select'),
            targetPage.locator('::-p-text(english)')
        ])
            .setTimeout(timeout)
            .click({
              offset: {
                x: 122.79999923706055,
                y: 31.79998779296875,
              },
            });
    }
    {
        const targetPage = page;
        await puppeteer.Locator.race([
            targetPage.locator('select'),
            targetPage.locator('::-p-xpath(//*[@id=\\"root\\"]/div/div[3]/div[2]/div/div[1]/div[1]/select)'),
            targetPage.locator(':scope >>> select'),
            targetPage.locator('::-p-text(english)')
        ])
            .setTimeout(timeout)
            .fill('arabic');
    }
    {
        const targetPage = page;
        await puppeteer.Locator.race([
            targetPage.locator('div.flex-1 > div.bg-white > div'),
            targetPage.locator('::-p-xpath(//*[@id=\\"root\\"]/div/div[3]/div[2]/div)'),
            targetPage.locator(':scope >>> div.flex-1 > div.bg-white > div'),
            targetPage.locator('::-p-text(arabicAI ReadyVoice)')
        ])
            .setTimeout(timeout)
            .click({
              delay: 668.8000000119209,
              offset: {
                x: 147.79999923706055,
                y: 95.79998779296875,
              },
            });
    }
    {
        const targetPage = page;
        await puppeteer.Locator.race([
            targetPage.locator('select'),
            targetPage.locator('::-p-xpath(//*[@id=\\"root\\"]/div/div[3]/div[2]/div/div[1]/div[1]/select)'),
            targetPage.locator(':scope >>> select'),
            targetPage.locator('::-p-text(english)')
        ])
            .setTimeout(timeout)
            .fill('bengali');
    }
    {
        const targetPage = page;
        await puppeteer.Locator.race([
            targetPage.locator('div.flex-1 > div.bg-white > div'),
            targetPage.locator('::-p-xpath(//*[@id=\\"root\\"]/div/div[3]/div[2]/div)'),
            targetPage.locator(':scope >>> div.flex-1 > div.bg-white > div'),
            targetPage.locator('::-p-text(bengaliAI ReadyVoice)')
        ])
            .setTimeout(timeout)
            .click({
              delay: 722.2999999523163,
              offset: {
                x: 137.79999923706055,
                y: 133.79998779296875,
              },
            });
    }
    {
        const targetPage = page;
        await puppeteer.Locator.race([
            targetPage.locator('select'),
            targetPage.locator('::-p-xpath(//*[@id=\\"root\\"]/div/div[3]/div[2]/div/div[1]/div[1]/select)'),
            targetPage.locator(':scope >>> select'),
            targetPage.locator('::-p-text(english)')
        ])
            .setTimeout(timeout)
            .fill('hindi');
    }
    {
        const targetPage = page;
        await puppeteer.Locator.race([
            targetPage.locator('select'),
            targetPage.locator('::-p-xpath(//*[@id=\\"root\\"]/div/div[3]/div[2]/div/div[1]/div[1]/select)'),
            targetPage.locator(':scope >>> select'),
            targetPage.locator('::-p-text(hindi)')
        ])
            .setTimeout(timeout)
            .click({
              offset: {
                x: 115.79999923706055,
                y: 21.79998779296875,
              },
            });
    }
    {
        const targetPage = page;
        await puppeteer.Locator.race([
            targetPage.locator('select'),
            targetPage.locator('::-p-xpath(//*[@id=\\"root\\"]/div/div[3]/div[2]/div/div[1]/div[1]/select)'),
            targetPage.locator(':scope >>> select'),
            targetPage.locator('::-p-text(english)')
        ])
            .setTimeout(timeout)
            .fill('vietnamese');
    }
    {
        const targetPage = page;
        await puppeteer.Locator.race([
            targetPage.locator('select'),
            targetPage.locator('::-p-xpath(//*[@id=\\"root\\"]/div/div[3]/div[2]/div/div[1]/div[1]/select)'),
            targetPage.locator(':scope >>> select'),
            targetPage.locator('::-p-text(hindi)')
        ])
            .setTimeout(timeout)
            .click({
              offset: {
                x: 116.79999923706055,
                y: 13.79998779296875,
              },
            });
    }
    {
        const targetPage = page;
        await puppeteer.Locator.race([
            targetPage.locator('select'),
            targetPage.locator('::-p-xpath(//*[@id=\\"root\\"]/div/div[3]/div[2]/div/div[1]/div[1]/select)'),
            targetPage.locator(':scope >>> select'),
            targetPage.locator('::-p-text(english)')
        ])
            .setTimeout(timeout)
            .fill('chinese');
    }

    await browser.close();

})().catch(err => {
    console.error(err);
    process.exit(1);
});
