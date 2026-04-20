const puppeteer = require('puppeteer');

(async () => {
  try {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    page.on('console', msg => console.log('BROWSER_LOG:', msg.text()));
    page.on('pageerror', err => console.log('PAGE_ERROR:', err.message));
    await page.goto('http://localhost:5176/');
    // Wait for react to paint
    await new Promise(r => setTimeout(r, 2000));
    await browser.close();
    console.log('Puppeteer check complete.');
  } catch (err) {
    console.error('PUPPETEER_ERROR:', err);
  }
})();
