import test, { expect } from "@playwright/test";
test("Launch", async({page})=>
{
   await page.goto("https://eventhub.rahulshettyacademy.com/login")

   console.log(await page.getByPlaceholder("you@email.com").textContent());
   await page.getByPlaceholder("you@email.com").fill("tejashwini@fireflink.com");
   await page.getByPlaceholder("••••••").fill("TejuFF@21");
   await page.getByText("Sign In",{exact:true}).click();

   console.log(await page.getByText("EventHub",{exact:true}).textContent());  //Locator-Class
   await page.click("#nav-events"); // //Locator-ID
   await page.getByTestId("nav-bookings").click(); //getByTestID)()
   await page.click("//a[contains(.,'API Docs')]")
   await page.getByTestId("nav-home").click();
   
   const diwali = await page.getByText("Dilli Diwali Mela",{exact:true})
   await diwali.evaluate(element=>{
    element.scrollIntoView({
        behavior:"smooth",
        block:"center"
    })
   })

await page.getByTestId("book-now-btn").first().click();
await page.getByTestId("ticket-count").click();
const number = await page.locator("ticket-count");
await expect(number).toHaveText("2");

})