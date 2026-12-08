export class AddPropPage{
    constructor(page)
    {
        this.page = page;
        this.PropertyAdd = page.getByRole("link", {name: "Add property"});
        this.PropFor = page.locator("#proptype")
        this.ListPlan = page.locator("#listtype")
        this.Subbtn = page.locator("#sub_frmproperty")
        this.propertyLabel = page.getByRole('textbox').nth(0);
        this.category = page.locator("#propcategory")
        this.cost = page.locator("#propcost")
        this.beds = page.locator("#propbeds")
        this.baths = page.locator("#propbaths")
        this.district = page.locator('select').nth(3)   
        this.Location = page.locator('select').nth(4)
        this.address = page.locator("#propaddress")
        this.label = page.locator("#introlabel")
        //this.summary = page.locator('.wysihtml5-editor')
        this.summary = page.frameLocator('iframe').locator('body[contenteditable="true"]')
        //this.filetoupload = page.locator("#userfile")
    }

    async AddProperty()
    {
        await this.PropertyAdd.click()
        await this.PropFor.selectOption("Rental")
        await this.ListPlan.selectOption("Featured Listing")
       // await this.Proplbl.fill("ABC")
       await this.propertyLabel.fill('ABC');
        await this.category.selectOption("Rooms")
        await this.cost.fill("5000000")
        await this.beds.fill("3")
        await this.baths.fill("3")
        await this.district.selectOption("Thiruvananthapuram")
        await this.Location.selectOption("Kowdiar, Trivandrum")
        await this.address.fill("Nikunjam Fortume, Kowdiar, TVM-695003")
        await this.label.fill("3 bedroom independent house for immediate sale!!!")
        await this.summary.fill("A spacious and well-maintained 3 BHK independent house is available for immediate sale.\n" +
        "3 spacious bedrooms\n" +
        "• Spacious living and dining area\n" +
        "• Kitchen with good ventilation\n" +
        "• Peaceful residential neighbourhood\n" +
        "• Suitable for families\n" +
        "• Good road access\n" +
        "\n" +
        "Interested buyers, please contact:\n" +
        "Phone: 9061256699");
        await this.page.locator('#userfile').setInputFiles('C:/Users/gopik/Downloads/Gopika_Resume (1).docx');
        await this.page.waitForTimeout(5000) 
    }
    async SubmitProperty()
    {
        await this.Subbtn.click()
    }
}