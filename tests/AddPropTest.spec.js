import {test, expect} from "../Fixtures/test-fixture"
test.describe("Kerala Property Add property Test", ()=>{
test.beforeEach("url loading", async({page})=>{
await page.goto("/member/myhome/")
});
test("Click on Add Property", async({page,AddProp})=>
{
    await (AddProp.AddProperty())
    // Verify submit button
    await expect(AddProp.Subbtn).toBeVisible();

    // Submit the form
    await AddProp.SubmitProperty();
    await expect(page.getByText('New Property Added')).toBeVisible();
})

})