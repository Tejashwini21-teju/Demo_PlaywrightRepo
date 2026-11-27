import test from "@playwright/test"
test("Xpath", async({browser})=>
{
const page = await browser.newPage();
await page.goto("https://demowebshop.tricentis.com/");
//1. And
//await page.locator("//input[type='text'] and input[id='small-searchterms']").fill("Mobile");
await page.locator("//input[@type='text' and @id='small-searchterms']").fill("Mobile");

//2. OR
await page.locator("//input[@type='text' or @id='small-searchterms']").first().fill("Books");
//3. Contains
console.log(
    await page.locator("//p[contains(text(),'Welcome to the new Tricentis store!')]").textContent());

})