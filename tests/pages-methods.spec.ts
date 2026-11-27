import {chromium, test} from "@playwright/test"
test("pages_methods", async({})=>
{
   //Launch browser Slowly
   const browser = await chromium.launch({
      headless: false,
      slowMo: 1500
   })
    const context = await browser.newContext();
   const page =  await context.newPage();
   const page1=await context.newPage();

    await page.goto("https://www.flipkart.com/", {
        timeout: 30000,
        waitUntil: "domcontentloaded",
        referer: "https://www.google.com/"
    });

   await page1.goto("https://amazon.com/");

    // Reload the Page
       await page.reload();
    
    // Navigate back to the previouse page
       await page.goBack();

    // Navigat to the next page
    await page.goForward();

    //Page title
    console.log(await page.title());

   //Page URL
    console.log(await page.url());

    //Viewport size
    console.log(page.viewportSize());

    // Set the ViewPort Size
    page.setViewportSize({width:500, height:500});
    
    // Wait time
    await page.waitForTimeout(2000);

   // Close the Page
   await page.close();

;})