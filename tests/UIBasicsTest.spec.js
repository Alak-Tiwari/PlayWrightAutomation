const {test, expect} = require('@playwright/test');
test('@Webst Client App login', async ({ page }) => {
   //js file- Login js, DashboardPage
   const email = "anshika@gmail.com";
   const productName = 'ZARA COAT 3';
   const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client");
   await page.getByPlaceholder("email@example.com").fill(email);
   await page.getByPlaceholder("enter your passsword").fill("Iamking@000");
   await page.getByRole('button',{name:"Login"}).click();
   await page.waitForLoadState('networkidle');
   await page.locator(".card-body b").first().waitFor();

   await page.locator(".card-body").filter({hasText:"ZARA COAT 3"})
   .getByRole("button",{name:"Add to Cart"}).click();

   await page.getByRole("listitem").getByRole('button',{name:"Cart"}).click();
 
   //await page.pause();
   await page.locator("div li").first().waitFor();
   await expect(page.getByText("ZARA COAT 3")).toBeVisible();
 
   await page.getByRole("button",{name :"Checkout"}).click();
 
   await page.getByPlaceholder("Select Country").pressSequentially("ind");
 
   await page.getByRole("button",{name :"India"}).nth(1).click();
   await page.getByText("PLACE ORDER").click();
 
   await expect(page.getByText("Thankyou for the order.")).toBeVisible();
})

test('First Playwright test',async ({browser})=>
{
    // JavaScript is asyncronous in nature,you need to explicitly ask to wait
    // by writing the keyword 'await' before asynchronous operations and if you're using await make sure the function is declared as async
    // This is important for Playwright tests as most operations like page navigation, element interaction, etc., are asynchronous.
    // function defined as ()=> means they are anonymous functions you can explicitly also mentioned them by writing function keyword like function(){}
    // browser is wrapped in curly braces to tell that it's playwrigh fixture otherwise it would be treated as a normal function parameter.
    // fixture's are nothing but global variable which can be accessed throughout the test.
    // playwright test code goes here
    const context   =   await browser.newContext();
    const page      =   await context.newPage();
    await page.goto('https://google.com');


});

test.only('First Page Playwright test',{tags:['Smoke']},async ({page}, testInfo)=>   //test.only means out of all the steps only this one would be performed
{
    const captureStep = async (name) => {
        const screenshot = await page.screenshot({ path: `screenshots/${name}.png` });
        await testInfo.attach(name, { body: screenshot, contentType: 'image/png' });
    };

    // playwright test code goes here

    // const context   =   await browser.newContext();
    // const page      =   await context.newPage();
    //above 2 line is not required when you want to open any site with default browser settings it will automatically use the default context and page provided by the fixture.
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await captureStep('01-page-loaded');
    
    await console.log(await page.title());
    await expect(page).toHaveTitle(/OrangeHRM/);
    await page.waitForTimeout(5000);
    
    await page.locator('input[placeholder="Username"]').fill('Admin');
    console.log(await page.locator('input[placeholder="Username"]').inputValue());
    await captureStep('02-username-filled');
    
    await page.waitForTimeout(1000); // wait for 1 second before filling the password field
    await page.locator('input[placeholder="Password"]').fill('admin123');
    await captureStep('03-password-filled');
    
    await page.waitForTimeout(1000);
    await page.locator('button[type="submit"]').click();
    await captureStep('04-login-button-clicked');
    await page.locator('li.oxd-main-menu-item-wrapper').first().waitFor({ state: 'visible' });
    const menuItem = await page.locator('li.oxd-main-menu-item-wrapper');//.waitFor({ state: 'visible' });waitFor is used for single item not for list of locators
    const count= await menuItem.count();
    await console.log(`Number of menu items: ${count}`);
    for (let i = 0; i < count; i++) {
        console.log(`Menu item ${i + 1}: ${await menuItem.nth(i).textContent()}`);
    }
    //textContent() for extracting the text
    //allTextContents() for extracting the text of all elements in the locator collection   
    
    await page.waitForTimeout(5000); // wait for 5 seconds after clicking the login button
    // console.log(await page.locator('input[placeholder="Username"]').waitFor({ state: 'visible' }).textContent());
    // console.log(await page.locator('input[placeholder="Password"]').waitFor({ state: 'visible' }).textContent());
    //as most of the application are nothing but network calls (microservices) so one very helpful wait would
    // be page.waitForLoadState('networkidle') to ensure the page has fully loaded before interacting with elements.
})