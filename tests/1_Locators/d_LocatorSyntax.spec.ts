import test from "@playwright/test";

test("Syntax", async({browser})=>
{
 const page = await browser.newPage();
   const ele= page.locator("//input", {
       has:page.locator("input"),
       hasNot:page.locator("button") ,
       hasNotText:"teju",
       hasText: "small"
    })
await ele.click();  //perform click Action

const a= await page.locator("input");
console.log(await a.count()); //should give number

const b= await page.locator("button");
console.log(await b.count());  //should give 0



})