import {Page,Locator} from '@playwright/test';
import { addToCartAndCheckout } from './addToCartAndCheckout';
import { LoginPage } from './LoginPage';
import { phonePage } from './phonePage';
import { selectCountryAndSubmit } from './selectCountryAndSubmit';
import { transactionProof } from './transactioProof';

export class POM
{
    LoginPage:LoginPage;
    addToCartAndCheckout: addToCartAndCheckout;
    phonePage:phonePage;
    selectCountryAndSubmit: selectCountryAndSubmit;
    transactionProof: transactionProof;

    constructor(page:Page)
    {
     this.LoginPage=new LoginPage(page);
     this.addToCartAndCheckout=new addToCartAndCheckout(page);
     this.phonePage=new phonePage(page);
     this.selectCountryAndSubmit=new selectCountryAndSubmit(page);
     this.transactionProof=new transactionProof(page);
    }

    getLoginPage()
    {
        return this.LoginPage;
    }

    getAddToCart()
    {
        return this.addToCartAndCheckout;
    }

    getPhonePage()
    {
        return this.phonePage;
    }

    getSelectCountry()
    {
        return this.selectCountryAndSubmit;
    }

    getTransaction()
    {
        return this.transactionProof;
    }

}module.exports={POM};