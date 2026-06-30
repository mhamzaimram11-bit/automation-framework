import {
  Before,
  After,
  BeforeAll,
  AfterAll,
  Status,
  setDefaultTimeout,
} from '@cucumber/cucumber';
import { chromium, Browser } from 'playwright';
import * as dotenv from 'dotenv';
import { CustomWorld } from './world';

dotenv.config();

setDefaultTimeout(60 * 1000);

let browser: Browser;

// Launch a single shared browser instance for the whole test run.
// Each scenario still gets its own isolated context (see Before/After below),
// so tests never leak state into one another.
BeforeAll(async function () {
  browser = await chromium.launch({
    headless: process.env.HEADLESS !== 'false',
  });
});

AfterAll(async function () {
  await browser.close();
});

// Only spin up a browser context for scenarios tagged @ui.
// @api scenarios skip this entirely, which keeps the API suite fast.
Before({ tags: '@ui' }, async function (this: CustomWorld) {
  this.context = await browser.newContext();
  this.page = await this.context.newPage();
});

After({ tags: '@ui' }, async function (this: CustomWorld, scenario) {
  if (scenario.result?.status === Status.FAILED && this.page) {
    const screenshot = await this.page.screenshot();
    this.attach(screenshot, 'image/png');
  }
  if (this.page) await this.page.close();
  if (this.context) await this.context.close();
});
