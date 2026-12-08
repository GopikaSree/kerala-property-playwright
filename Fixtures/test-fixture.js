import {test as base, expect} from '@playwright/test'
import {loginpage} from '../pages/loginpage'
import {HomePage} from '../pages/HomePage'
import {AddPropPage} from '../pages/AddPropPage'

export const test = base.extend({

login:async({ page}, use) => {
const login = new loginpage(page)
await use(login)
},

home:async({ page}, use) => {
const home = new HomePage(page)
await use(home)
},

AddProp:async({ page}, use) => {
const AddProp = new AddPropPage(page)
await use(AddProp)
},

})
export{ expect }