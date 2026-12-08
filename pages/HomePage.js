export class HomePage{
    constructor(page)
    {
        this.page = page;
        this.headingname = page.getByRole("heading", {name: "Anu"});
        this.myhome = page.getByRole('heading', { name: 'My Home' })
        this.myPropertytext = page.getByText("My Properties");
        this.myaccount = page.getByRole("link", {name: "My Account"});
    }

    async VerifyMyAccount()
    {
        await this.myaccount.click()
    }

}