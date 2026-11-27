import test from "@playwright/test";

test("Locator API's", async({page})=>{

    await page.goto("https://amazon.com/");
    await page.getByPlaceholder("Search Amazon").fill("Mobiles");

    // Locate all suggestions
    let suggestionlist = page.locator('//div[@class="nav-template nav-flyout-content"]');

    // Print total suggestions
    console.log("Total List Count" + await suggestionlist.count());

    //ALL
    let allsuggestionlist = await suggestionlist.all();
    console.log("All List " + allsuggestionlist);

    //First
    console.log(suggestionlist.first());

    //last
    console.log(suggestionlist.last());

    //nth(number)
    console.log(suggestionlist.nth(5));

    //filter
   console.log(await suggestionlist.filter({hasText:"shoes for men"}).count());
    
   //and() , or()
  let ele= await page.locator("").and (page.locator("")).count()
   console.log(ele);

   //textContent(), innerText()
   console.log(await suggestionlist.first().textContent());
   console.log(await suggestionlist.first().innerText());
   
   // All textContent(), All innerText()
   console.log(await suggestionlist.first().allTextContents());
   console.log(await suggestionlist.first().allInnerTexts());
    
   //boundingBox() 
    console.log(await suggestionlist.nth(5).boundingBox());
   
})