//import {test, expect} from '@playwright/test'
//import { HomePage } from '../pages/HomePage'
//import { loginpage } from '../pages/loginpage'
import {test, expect} from "../Fixtures/test-fixture"

//import { beforeEach } from 'node:test'

//let home
//let login
test.describe("Kerala Propery Home page Test", ()=>{
test.beforeEach("url loading", async({page})=>{
//await page.goto(process.env.BASEURL)
await page.goto("/member/myhome/")

//home = new HomePage(page)
//login = new loginpage(page)
//await login.Setvalues(process.env.LOGINUSERNAME,process.env.LOGINPASSWORD)
//await login.Login()
//await expect(page).toHaveURL("https://keralaproperty.in/member/myhome/")
//await expect(page).toHaveURL("/member/myhome")
});
test("My Property is visible", async({page, home})=>
{
    await expect(home.myPropertytext).toBeVisible()
    await page.waitForTimeout(3000)
})

test("My Home is visible", async({page,home})=>
{
    await expect(home.myhome).toBeVisible()
    //await expect(page).toHaveURL("https://keralaproperty.in/member/myhome/")
    await page.waitForTimeout(3000)
})

test("My Name is visible", async({page,home})=>
{
    await expect(home.headingname).toHaveText('Anu')
    await page.waitForTimeout(3000)
})

test("Click MyAccount", async({home})=>
{
    await home.VerifyMyAccount()
    //await expect(page).toHaveURL("https://keralaproperty.in/member/myhome/")
    //await page.waitForTimeout(3000)
})
})