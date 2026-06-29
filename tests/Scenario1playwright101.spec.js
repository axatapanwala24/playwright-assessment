import { test, expect, chromium } from '@playwright/test';

test.describe('TestMu AI Selenium Playground Tests', () => {
  const capabilities = {
        browserName: 'Chrome',
        browserVersion: 'dev',
        'LT:Options': {
          username: 'axatapanwala',
          accessKey: 'LT_FVlLr0faHxmXpRC3a746YDN22sBjRBzn99l8ApZYutpL9tI',
          platformName: 'Windows 10',
          project: 'Playwright-101-Exam',
          build: 'Playwright-101-Exam',
          name: 'Playwright-101-Scenario1',
          w3c: true,
          video: true,
          network: true,
          console: true,
          plugin: 'node_js-node_js'
        }
      };
     
  let browser;
  let page;

  test.beforeAll(async () => {
    browser = await chromium.connect({
      wsEndpoint: `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(
        JSON.stringify(capabilities)
      )}`,
    });
  });
 
  test.afterAll(async () => {
    await browser.close();
  });
 
  test.beforeEach(async () => {
    page = await browser.newPage();
  });
 
  test.afterEach(async () => {
    await page.close();
  });

  test('Test Scenario 1: Simple Form Demo', async ({ page }) => {

    // Step 1: Open TestMu AI Selenium Playground
    await page.goto('https://www.testmuai.com/selenium-playground/', {
      waitUntil: 'networkidle',
      timeout: 30000
    });

    // Step 2: Click "Simple Form Demo"
    const simpleFormDemoLink = page.locator('a', { hasText: 'Simple Form Demo' }).first();
    await expect(simpleFormDemoLink).toBeVisible({ timeout: 10000 });
    await simpleFormDemoLink.click();

    // Step 3: Validate URL contains "simple-form-demo"
    await page.waitForURL(/.*simple-form-demo.*/, { timeout: 15000 });
    await expect(page).toHaveURL(/.*simple-form-demo.*/);

    // Wait for page to fully load
    await page.waitForTimeout(3000);

    // Step 4: Variable for the message
    const testMessage = 'Welcome to TestMu AI';

    // Step 5: Enter the message in the text box
    const messageInput = page.locator('input#user-message');
    await expect(messageInput).toBeVisible({ timeout: 10000 });
    await messageInput.click();
    await messageInput.fill(testMessage);
    await expect(messageInput).toHaveValue(testMessage, { timeout: 5000 });

    // Step 6: Click "Get Checked Value"
    const getCheckedValueBtn = page.locator('button#showInput');
    await expect(getCheckedValueBtn).toBeVisible({ timeout: 10000 });
    await getCheckedValueBtn.click();

    // Wait for message to appear
    await page.waitForTimeout(2000);

    // Step 7: Validate displayed message matches input
    const displayedMessage = page.locator('p#message');
    await expect(displayedMessage).toBeVisible({ timeout: 10000 });
    await expect(displayedMessage).toHaveText(testMessage, { timeout: 10000 });

    console.log('Test Scenario 1 completed successfully!');
    //close the browser
    await browser.close();
  });
});