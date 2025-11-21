import{Page,Locator,expect} from '@playwright/test';

export class transactionProof
{
    page:Page;
    proof:Locator;

    constructor(page:Page)
    {
        this.page=page;
        this.proof=page.getByText(/next few week/i);
    }

    async verify()
    {
       await expect(this.proof).toBeVisible({timeout:10000});
       const successProof=await this.proof.textContent();
       console.log(successProof);  
    }
}module.exports={transactionProof};