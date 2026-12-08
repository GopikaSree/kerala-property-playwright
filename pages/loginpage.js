export class loginpage {
    constructor(page)
    {
        this.page = page;
        this.usernamefield = page.locator("#ulogin")
        this.passwordfield = page.locator("#upass")
        this.loginbutton = page.locator("#sub_logbtn")
        this.logo = page.locator(".brand-logo")
    }

    async Setvalues(user,pswd){
        await this.usernamefield.fill(user)
        await this.passwordfield.fill(pswd)
    }

    async Login()
    {
        await this.loginbutton.click()
    }

    async LogoClick()
    {
        await this.logo.click()
    }
}