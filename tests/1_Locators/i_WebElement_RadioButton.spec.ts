import test from "@playwright/test";
test("WE_button", async({page})=>
{
   await page.goto("https://demoqa.com/radio-button");
   await page.locator("#yesRadio").click();
   await page.locator("#yesRadio").isChecked();
   
})