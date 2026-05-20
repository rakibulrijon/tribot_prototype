const puppeteer = require('puppeteer'); // v23.0.0 or later



(async () => {

    const browser = await puppeteer.launch();

    const page = await browser.newPage();

    const timeout = 5000;

    const longTimeout = 15000;

    page.setDefaultTimeout(timeout);



    page.on('dialog', async (dialog) => {

        await dialog.accept();

    });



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

                x: 28.79998779296875,

                y: 17.199981689453125,

              },

            });

    }

    {

        const targetPage = page;

        const chatInput = puppeteer.Locator.race([

            targetPage.locator('::-p-aria(How are you feeling?)'),

            targetPage.locator('textarea'),

            targetPage.locator('::-p-xpath(//*[@id=\\"root\\"]/motion-0/div/div[3]/div[2]/div/div[2]/form/div/textarea)'),

            targetPage.locator(':scope >>> textarea')

        ]).setTimeout(timeout);

        await chatInput.fill('test message');

        await targetPage.locator('[title="Send message"]').setTimeout(timeout).click();

    }

    {

        const targetPage = page;

        await targetPage.locator('[aria-label="Stop system"]').setTimeout(longTimeout).click();

    }

    {

        const targetPage = page;

        await targetPage.waitForFunction(

            () => document.body.innerText.includes('System halted.'),

            { timeout: longTimeout }

        );

    }



    await browser.close();



})().catch(err => {

    console.error(err);

    process.exit(1);

});


