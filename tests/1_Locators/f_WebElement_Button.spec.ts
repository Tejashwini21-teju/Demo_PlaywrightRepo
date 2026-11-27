import test from "@playwright/test";
test("WE_button", async({page})=>
{
   await page.goto("https://demoqa.com/buttons?utm_source=chatgpt.com");
   //1. Click()
   //await page.locator("#fRMtn").click();
   await page.getByRole("button", {name:"Click Me", exact:true}).click();

    //2. Right Click()
      await  page.locator("#rightClickBtn").click({
            button:"right",
            clickCount:1,
            force:true,
            timeout:5000,
            position:{x:40,y:20} 
            })


//3. Double Click
await page.locator("#doubleClickBtn").dblclick();
})
