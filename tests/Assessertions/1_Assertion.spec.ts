import test, { expect } from "@playwright/test";

test("Auto  Retring Assesrtion", async({page})=>
{
    await page.goto("https://demoapps.qspiders.com/ui?scenario=1");
    
    //Exact match
    await expect(page).toHaveURL("https://demoapps.qspiders.com/ui?scenario=1");

    //exact Match
    await expect(page).toHaveTitle("")

})