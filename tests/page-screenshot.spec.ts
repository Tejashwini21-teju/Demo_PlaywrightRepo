import {test} from "@playwright/test"
test("Page-Screenshot", async({browser})=>
{
const page = await browser.newPage();
await page.goto("https://amazon.com/");
await page.waitForTimeout(2000);
await page.screenshot({
  path: "tests/screenshots/screenshot1.png",
   fullPage: true , // will capture complete page (inclused scroll bar data)
  //  type: "png",
    // quality: 21, // Support only JPEG
   // omitBackground: true    //supports only for png
})
console.log("screenshot captured successfully");
await page.close();
}
)