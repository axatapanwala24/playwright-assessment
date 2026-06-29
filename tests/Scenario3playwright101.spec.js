import { test, expect, chromium } from '@playwright/test';

test.describe('TestMu AI Selenium Playground Tests', () => {

  test('Test Scenario 3: Input Form Submit', async () => {

    const capabilities = {
      browserName: 'Chrome',
      browserVersion: 'dev',
      'LT:Options': {
        username: 'axatapanwala',
        accessKey: 'LT_FVlLr0faHxmXpRC3a746YDN22sBjRBzn99l8ApZYutpL9tI',
        platformName: 'Windows 10',
        project: 'Playwright-101-Exam',
        build: 'Playwright-101-Exam',
        name: 'Playwright-101-Scenario3',
        w3c: true,
        video: true,
        network: true,
        console: true,
        plugin: 'node_js-node_js'
      }
    };

    const browser = await chromium.connect({
      wsEndpoint: `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(JSON.stringify(capabilities))}`
    });

    const page = await browser.newPage();

    // Step 1: Open Selenium Playground
    await page.goto('https://www.testmuai.com/selenium-playground/', {
      waitUntil: 'load'
    });

    // Click "Input Form Submit"
    await page.getByText('Input Form Submit').click();

    // Step 2: Click Submit without filling form
    const submitBtn = page.getByRole('button', { name: 'Submit' }).first();
    await submitBtn.click();

    // Step 3: Assert error message
    const nameField = page.locator('#name');
    await expect(nameField).toBeVisible();
    const validationMessage = await nameField.evaluate(el => el.validationMessage);
    expect(validationMessage).toContain('Please fill');

    // Step 4: Fill all fields
    await page.fill('#name', 'Axata Panwala');
    await page.fill('#inputEmail4', 'axata@example.com');
    await page.fill('#inputPassword4', 'Axata@123');
    await page.fill('#company', '1Rivet US Inc');
    await page.fill('#websitename', 'www.1rivet.com');

    // Step 5: Select country
    await page.selectOption('select[name="country"]', { label: 'United States' });

    await page.fill('#inputCity', 'New York');
    await page.fill('#inputAddress1', 'Street 1');
    await page.fill('#inputAddress2', 'Street 2');
    await page.fill('#inputState', 'NY');
    await page.fill('#inputZip', '10001');

    // Step 6: Click Submit
    await submitBtn.click();

    // Step 7: Validate success message
    await expect(page.locator('.success-msg')).toHaveText(
      'Thanks for contacting us, we will get back to you shortly.',
      { timeout: 15000 }
    );

    console.log('Test Scenario 3 completed successfully!');

    await browser.close();

  });

});