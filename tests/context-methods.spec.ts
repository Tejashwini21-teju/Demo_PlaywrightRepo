
import { test } from "@playwright/test";

test("contextMethods", async ({ browserName, context }) => {

    console.log("Browser Name: " + browserName);

    const page1 = await context.newPage();
    const page2 = await context.newPage();

    console.log("Created Pages: " + context.pages().length);

    await page1.goto("https://www.amazon.com/", {
       waitUntil: "domcontentloaded",
        timeout: 60000
       
    });

    console.log("Amazon page loaded");

    await page2.goto("https://www.flipkart.com/", {
        waitUntil: "domcontentloaded",
        timeout: 60000
    });

    console.log("Flipkart page loaded");

    const pages = context.pages();

    for (const page of pages) {
        console.log("Page URL: " + page.url());
        console.log("Page Title: " + await page.title());
    }

    await context.close();

});
