import {test, expect} from "../Fixtures/test-fixture"

//let login
test.describe("Kerala Property Login test", ()=>{
test.beforeEach("url loading", async({page})=>{
await page.goto(process.env.BASEURL)
//login = new loginpage(page)
});
test("Verifying logo is visible", async({page, login})=>
{
    await expect(login.logo).toBeVisible()
})

test("Valid Login", async({page,login})=>
{
   // await login.Setvalues("gopikamenon86@gmail.com", "godsin@123")
    await page.goto("member/login/")
    await login.Setvalues(process.env.LOGINUSERNAME, process.env.LOGINPASSWORD)
    await login.Login()
    await expect(page).toHaveURL("/member/myhome/")
})

test("Invalid Login", async({page,login})=>
{
    await page.goto("member/login/")
    await login.Setvalues("anu1234@gmail.com", "anu123")
    await login.Login()
    await expect(page).toHaveURL("https://keralaproperty.in/member/login/")

})

test("Logo navigates to homepage on click", async({page,login})=>
{
    await page.goto("member/login/")
    await login.LogoClick()
    await expect(page).toHaveURL("https://keralaproperty.in")
})
})