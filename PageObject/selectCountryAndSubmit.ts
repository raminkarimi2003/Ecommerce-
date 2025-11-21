import {expect,Page,Locator} from '@playwright/test';

export class selectCountryAndSubmit
{
  page:Page;
  select:Locator;
  countryList: Locator;
  agree:Locator;
  purchase:Locator;

    constructor(page:Page)
    {
       this.page=page;
       this.select=page.locator("input.validate");
       this.countryList=page.locator("ul li a");
       this.agree=page.getByText(/I agree with/i);
       this.purchase=page.getByRole("button",{name:/purchase/i});
    }

    async typeCountryName(country:string) 
    {
      // THIS IS THE FIX: Wait for the input to be visible and ready
        await expect(this.select).toBeVisible({ timeout: 15000 });
        await expect(this.select).toBeEnabled({ timeout: 5000 });
        await this.select.pressSequentially(country, { delay: 100 });
    }

    async selectCountry(country:string)
    {
      const list= this.countryList;  //take the list  (based on the type countries) into variable
      const list_size=await list.count();    // take the size of the list
      console.log("The size of the list is",{list_size});
      await expect(this.countryList.first()).toBeVisible({timeout:10000});  // wait to be visible(an first country)
      for(let j=0;j<list_size;j++)
      {

       const list1=await list.nth(j).textContent();
        if(list1?.trim()===country)
        {
           await list.nth(j).click();  // click on the desired country
           break;
        }
            
      }
    }

    async agreeAndSubmit()
    {
      await this.agree.check(); // click on checkbox with regex
      await this.purchase.click();
    }

} module.exports={selectCountryAndSubmit};