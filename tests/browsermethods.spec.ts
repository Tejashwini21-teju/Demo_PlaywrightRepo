import {test} from "@playwright/test";
test("Testing1", async({browser, browserName})=>{

    //create a new browser context
    const contaxt = await browser.newContext();

    //browsername
    console.log(browserName);
    
    //browsername
    console.log(browser.browserType().name());

    //browser varsion
    console.log(browser.version());

    //browser connection verification
   const browserConection = await browser.isConnected();
   console.log(browserConection);

   //list of contexts created
   const context2 = await browser.newContext();
   const totalContexts = await browser.contexts
   console.log(totalContexts.length);

        // Create a new page
    const page =await contaxt.newPage();

//Navigate to the Website
await page.goto("https://demowebshop.tricentis.com/");

//Click on register Link
await page.getByRole("link", {name:"Register"}).click();

// close the browser
browser.close();
}
)