import {Page,Locator} from '@playwright/test';

export class phonePage
{
    page:Page;
    iphoneX_Remove:Locator;
    nokiaEdge:Locator;
    checkout:Locator;

    constructor(page:Page)
    {
       this.page=page;
       this.iphoneX_Remove=page.locator("tr").filter({hasText:'Iphone X'}).locator("button");  
       this.nokiaEdge=page.locator("tr").filter({hasText:/Nokia edge/i}).locator(".text-center strong");  
       this.checkout=page.getByText(/checkout/i);    
    }


    async removePhone()
    {
        await this.iphoneX_Remove.click();
    }

    async nokiaEdge_Total()
    {
     let number: any;
     number=await this.nokiaEdge.nth(1).textContent();
     console.log("the total price is",{number});  // get the phone total
     number=Number(number.split(".").at(1));
     console.log("the total for Nokia edge price is",{number});
    
    }
    

    async Checkout()
    {
        await this.checkout.click();
    }

} module.exports={phonePage};