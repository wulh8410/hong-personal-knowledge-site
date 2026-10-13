import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';
const { chromium } = createRequire(import.meta.url)('C:/Users/xiang/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  const base = 'http://127.0.0.1:8768/whitepaper-library.html';
  const out = fileURLToPath(new URL('.', import.meta.url));
  const assert = (condition, message) => { if (!condition) throw Error(message); };
  const noOverflow = async label => assert(!(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)), label + ' overflow');
  const capture = async name => page.screenshot({ path: `${out}/${name}.png`, fullPage: true });
  await page.goto(base);
  await page.locator('.book-row').last().waitFor();
  assert(await page.locator('.book-row').count() === 5, 'Library count');
  await capture('library-desktop');
  for (const variant of ['shelf', 'compact', 'editorial']) {
    await page.selectOption('select', variant);
    await noOverflow('Desktop ' + variant);
  }
  const counts = [13, 12, 11, 24, 12];
  for (let i = 0; i < 5; i++) {
    await page.locator('.book-row .primary').nth(i).click();
    assert(await page.locator('.toc-grid .chapter-link').count() === counts[i], 'Chapter count ' + i);
    await page.locator('.book-hero .primary').click();
    assert(await page.locator('.reading-body p').count() > 0, 'Missing sample ' + i);
    await page.locator('.page-nav button').last().click();
    assert((await page.locator('.chapter-eyebrow').textContent()).includes('2'), 'Next chapter ' + i);
    await page.locator('#library-nav').click();
  }
  await page.locator('#home-nav').click();
  assert(await page.locator('.home-list .book-row').count() === 5, 'Home count');
  await capture('home-desktop');
  await page.locator('#library-nav').click();
  await page.locator('.book-row .primary').nth(3).click();
  await capture('book-overview-desktop');
  await page.locator('.book-hero .primary').click();
  await page.locator('.desktop-focus').click();
  assert((await page.locator('body').getAttribute('class')).includes('focus'), 'Focus');
  await page.locator('.desktop-focus').click();
  await capture('reader-desktop');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('.mobile-toc-button').click();
  assert(!(await page.locator('#drawer').isHidden()), 'Drawer');
  await page.keyboard.press('Escape');
  assert(await page.locator('#drawer').isHidden(), 'Drawer close');
  await page.locator('.mobile-toc-button').click();
  await page.locator('#drawer-content .chapter-link').nth(3).click();
  assert(await page.locator('#drawer').isHidden(), 'Drawer selection');
  await capture('reader-mobile');
  await noOverflow('Mobile reader');
  await page.locator('#library-nav').click();
  for (const variant of ['editorial', 'shelf', 'compact']) {
    await page.selectOption('select', variant);
    await noOverflow('Mobile ' + variant);
  }
  await page.selectOption('select', 'editorial');
  await capture('library-mobile');
  await page.locator('#home-nav').click();
  await noOverflow('Mobile home');
  await capture('home-mobile');
  await page.goto(base);
  await page.locator('.hero .text-link').click();
  assert((await page.locator('.chapter-eyebrow').textContent()).includes('4'), 'Resume');
  assert(!errors.length, JSON.stringify(errors));
  const report = { status: 'passed', bookChapterCounts: counts, viewports: ['1440x1000', '390x844'], checks: ['five home entries', 'three library layouts', 'five actual chapter directories', 'five excerpt readers', 'next chapter', 'desktop focus', 'mobile drawer / Escape / chapter choice', 'same browser resume', 'no horizontal overflow'], errors };
  fs.writeFileSync(`${out}/verification.json`, JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report));
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
