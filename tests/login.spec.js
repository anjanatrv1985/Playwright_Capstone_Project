const { test, expect } =  require('@playwright/test');

const JsonReader = require('../utils/jsonReader');

test('Valid Login',async ({page})=>
    {

 const data =  JsonReader.getTestData();

 await page.goto('/ecommerce/login');

 await page.locator('#email').fill(data.validUser.email);

 await page.locator('#password').fill(data.validUser.password);

 await page.getByRole('button', { name: 'Login' }).click();

await expect(page).toHaveURL(/\/ecommerce$/);

});