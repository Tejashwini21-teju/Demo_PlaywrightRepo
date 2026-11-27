import test from "@playwright/test";
test("getByRole", async({browser})=>
{
   const page= await browser.newPage();
   page.goto("https://demoqa.com/buttons");
   
   //getByRole
   
   const aa= await page.getByRole("button",{
    name:"Click Me",
  //  level:1,
    //checked:true,
    //disabled:false,
   // selected:false,
    //passed:true,
   // includeHidden:true,
    exact:true,
   // expanded:true
   })
aa.click();
   
   //2. getByTest
   const en= await page.getByText("EN",{
    exact:true }
)
await en.click();
   
   //3. getByAltTest
   const bb=page.getByAltText("Operation Bluey Edition Board Game for Kids – Electronic Talking Game with All-in-1 Carrying Case – 2 Ways to Play – 1+ Pla…",{
    exact:true
   })
   console.log(
    bb.textContent());

   //4. getByTestID
//    page.getByTestId("",
//     {
//     exact:true
//     } )

//5. getByLabel
 page.getByLabel("",
    {
        exact:true
    }
)


//6. getByPlaceholder
const cc= await page.getByPlaceholder("Search Amazon",
    {
        exact:true
    }
)
cc.click();

//7. getByTitle()
const title =  await page.getByTitle("const cc= await",
    {
        exact:true
    }
)
console.log(
 title.textContent());
})

