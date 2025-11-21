import {Locator, Page} from '@playwright/test';

export class addToCartAndCheckout
{
    page:Page;
    card:Locator;
    checkout: Locator;
    
    constructor(page:Page)
    {
        this.page=page;  
        this.card=page.locator(".card");
        this.checkout=page.locator('a:has-text("checkout")');  // selector with tag a has text 
    }

    async addToCart()
    {
      await this.page.waitForURL("https://rahulshettyacademy.com/angularpractice/shop");  // wait for the page to be loaded
     let count=await this.card.count();
     for(let i=0;i< count;i++)
     {
        await this.card.locator(".btn").nth(i).click();
     }
    }

    async Checkout()
    {
     await this.checkout.click();
    }
    
} 
module.exports={addToCartAndCheckout};