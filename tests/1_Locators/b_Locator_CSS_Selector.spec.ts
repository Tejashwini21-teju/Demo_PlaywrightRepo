
import test from "@playwright/test";

test("CSS Selector", async({browser})=>
{
const page = await browser.newPage();
const application = await page.goto("https://demowebshop.tricentis.com/");

//1. Tagname/Type Selector / Element Selector
await page.locator("input").first().fill("Phones")
//2. ID Selector
await page.locator("#small-searchterms").fill("Mobile");

//3. Class Selector
console.log(
await page.locator(".poll-display-text").textContent());

//4. Attribute Selector
await page.locator("[name='NewsletterEmail']").fill("new one");

//5. Universal Selector
console.log(
 await page.locator("*").count());

 //6. Tag+ID Selector
 await page.locator("input#small-searchterms").fill("Laptop");

 //7. Tag+Class Selector
 await page.locator("li.inactive").first().click();

 //8. Tag+Attribute Selector
 await page.locator("input[value='Subscribe']").click();

 //9. Desendent Selector
 const ele =  page.locator("a img")
 await ele.count();

 //10. Chaild
 const ele2 =  page.locator("li>a");
 await ele2.count();

});

