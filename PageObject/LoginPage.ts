import {Locator, Page,expect} from '@playwright/test';



export class LoginPage
{
 page:Page;
 username: Locator;
 password:Locator;
 checkbox:Locator;
 signInButton:Locator;
 
 constructor(page:Page)
 {
    this.page=page;
    this.username=page.locator("#username")
    this.password=page.locator("#password");
    this.checkbox=page.locator("[type='checkbox']");
    this.signInButton=page.getByRole("button",{name:'Sign In'});
 }

 async getURL(URL:string)
 {
    await this.page.goto(URL);
    await this.page.waitForLoadState('networkidle'); // Wait for no network activity
    const pageTitle=await this.page.title();
    await expect(this.page).toHaveTitle(pageTitle);
 }

 async signIn(username:string,password:string)
 {
   await this.username.fill(username);
   await this.password.fill(password);
   await this.checkbox.click();
   await this.signInButton.click();
 }
}
module.exports={LoginPage};