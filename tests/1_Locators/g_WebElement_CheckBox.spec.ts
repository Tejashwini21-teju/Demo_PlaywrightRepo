import test from "@playwright/test";
test("WE_button", async({page})=>
{
   await page.goto("https://demoqa.com/checkbox");

   await page.getByRole("checkbox", { exact:true}).check();
   await page.getByRole("checkbox", { exact:true}).uncheck();

   await page.getByRole("checkbox", { exact:true}).check();
   console.log(await page.getByRole("checkbox", { exact:true}).isChecked());

});