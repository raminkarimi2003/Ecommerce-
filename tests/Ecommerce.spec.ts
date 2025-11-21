import {test} from '@playwright/test';
const  dataSet=JSON.parse(JSON.stringify(require("../data/data.json"))) //first convert it to string, then convert to javascript object
import {POM} from '../PageObject/POM';

test('Ecommerce app',async function({page})
{
    const pOM=new POM(page);
    const LoginPage=pOM.getLoginPage();
    await LoginPage.getURL(dataSet.URL);
    await LoginPage.signIn(dataSet.username,dataSet.password);
    const addToCart=pOM.getAddToCart();
    await addToCart.addToCart();
    await addToCart.Checkout();
    const phonePage=pOM.getPhonePage();
    await phonePage.removePhone();
    await phonePage.nokiaEdge_Total();
    await phonePage.Checkout();
    const selectCountry=pOM.getSelectCountry()
    await selectCountry.typeCountryName("Ir");
    await selectCountry.selectCountry("Iran");
    await selectCountry.agreeAndSubmit();
    const transaction=pOM.getTransaction();
    await transaction.verify();
});