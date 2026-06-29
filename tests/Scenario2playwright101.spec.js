const { test, expect, chromium } = require('@playwright/test');
 
 
function getBrowser() {
  const capabilities = {
    browserName: 'Chrome',
    browserVersion: 'dev',
    'LT:Options': {
      username: 'axatapanwala',
        accessKey: 'LT_FVlLr0faHxmXpRC3a746YDN22sBjRBzn99l8ApZYutpL9tI',
        platformName: 'Windows 10',
        project: 'Playwright-101-Exam',
        build: 'Playwright-101-Exam',
        name: 'Scenario2playwright101',
      w3c: true,
      video: true,
      network: true,
      console: true,
      plugin: 'node_js-node_js'
    }
  };
 
  return chromium.connect({
    wsEndpoint: `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(JSON.stringify(capabilities))}`,
  });
}
 
class DragAndDropSlidersPage {
  constructor(page) {
    this.page = page;
 
    this.dragDropSlidersLink = page.getByText('Drag & Drop Sliders');
 
    this.slider = page.locator("input[value='15']");
    this.sliderValue = page.locator('#rangeSuccess');
  }
 
  async navigateToPlayground() {
    await this.page.goto(
      'https://www.testmuai.com/selenium-playground/',
      { waitUntil: 'load' }
    );
  }
 
  async openDragDropSlidersPage() {
    await this.dragDropSlidersLink.click();
  }
 
  async verifyPageLoaded() {
    await expect(this.page).toHaveURL(/drag-drop-range-sliders-demo/);
    await expect(this.slider).toBeVisible();
  }
 
  async moveSliderToValue(targetValue) {
 
    const min = Number(await this.slider.getAttribute('min'));
    const max = Number(await this.slider.getAttribute('max'));
 
    const box = await this.slider.boundingBox();
 
    if (!box) {
      throw new Error('Unable to get slider dimensions');
    }
 
    const range = max - min;
    const sliderWidth = box.width;
 
    const targetX =
      box.x + ((targetValue - min) / range) * sliderWidth;
 
    const centerY = box.y + box.height / 2;
 
    await this.page.mouse.move(box.x + 1, centerY);
    await this.page.mouse.down();
    await this.page.mouse.move(targetX, centerY, { steps: 25 });
    await this.page.mouse.up();
 
    // Retry logic
    let currentValue = Number(await this.sliderValue.textContent());
    let attempts = 5;
 
    while (currentValue !== targetValue && attempts > 0) {
 
      const difference = targetValue - currentValue;
      const adjustment = (difference / range) * sliderWidth;
 
      await this.page.mouse.move(targetX, centerY);
      await this.page.mouse.down();
      await this.page.mouse.move(targetX + adjustment, centerY, { steps: 10 });
      await this.page.mouse.up();
 
      currentValue = Number(await this.sliderValue.textContent());
      attempts--;
    }
 
    expect(currentValue).toBe(targetValue);
  }
}
 
 
test('✅ Verify slider reaches 95 (LambdaTest + POM)', async () => {
 
  const browser = await getBrowser();
  const page = await browser.newPage();
 
  const sliderPage = new DragAndDropSlidersPage(page);
 
  await sliderPage.navigateToPlayground();
  await sliderPage.openDragDropSlidersPage();
  await sliderPage.verifyPageLoaded();
  await sliderPage.moveSliderToValue(95);
 
  await expect(sliderPage.sliderValue).toHaveText('95');
 
  console.log('✅ Scenario 2  Passed');
 
  await browser.close();
});