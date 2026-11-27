import test from "@playwright/test";
test("WE_button", async({page})=>
{
   await page.goto("https://demoqa.com/text-box");
   
   await  page.locator("#userName").fill("Tejashwini");
   await page.fill("#userName","Teja")

   console.log(await page.locator("#userName").inputValue());
   console.log(await page.locator("#userEmail").inputValue());
    await page.inputValue("#userEmail")

    await page.locator("#userName").clear();
    await page.locator("#userName").fill("Tejashwini");
    //await page.clear("#userName");

    await page.locator("#userName").fill("Tejashwini");
    await  page.locator("#userName").fill("");
});