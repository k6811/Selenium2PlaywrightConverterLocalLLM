# 📖 Conversion SOP: Selenium Java to Playwright TS

## 🎯 Goal
Standardize the transformation of legacy Selenium code into modern, asynchronous Playwright code.

## 📥 Input
- Valid Java source code using Selenium WebDriver and TestNG annotations.

## 📤 Output
- Valid TypeScript (.ts) file using `@playwright/test`.

## 🛠️ Step-by-Step Logic
1. **Import Mapping:**
   - Map `org.testng.annotations.*` to `@playwright/test`.
   - Map `org.openqa.selenium.*` to `@playwright/test`.
2. **Setup/Teardown Mapping:**
   - `@BeforeMethod` -> `test.beforeEach(async ({ page }) => { ... })`
   - `@AfterMethod` -> `test.afterEach(async ({ page }) => { ... })`
   - `@BeforeClass` -> `test.beforeAll`
3. **Test Mapping:**
   - `@Test` -> `test('test name', async ({ page }) => { ... })`
4. **Locators & Actions:**
   - `driver.findElement(By.id("..."))` -> `page.locator('#...')` or `page.getByTestId(...)`.
   - `.sendKeys("...")` -> `.fill("...")`.
   - `.click()` -> `.click()`.
5. **Wait Handling:**
   - Remove `Thread.sleep()`.
   - Remove explicit `WebDriverWait` for simple visibility.
   - Use Playwright's auto-waiting.
6. **Assertions:**
   - `Assert.assertEquals(actual, expected)` -> `expect(actual).toBe(expected)`.
   - `Assert.assertTrue(element.isDisplayed())` -> `await expect(page.locator('...')).toBeVisible()`.

## ⚠️ Edge Cases
- **Iframes:** Switch to `page.frameLocator()`.
- **Multiple Windows:** Use `browserContext.waitForEvent('page')`.
- **Custom Utilities:** Preserve logic but adapt browser-interacting methods to Playwright's `Page` object.
