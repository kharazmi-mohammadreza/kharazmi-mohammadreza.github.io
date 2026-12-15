import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const pages = [
  '/', '/fa/', '/insights/', '/fa/insights/', '/lab/', '/fa/lab/', '/about/', '/fa/about/', '/contact/', '/fa/contact/', '/404/', '/fa/404/'
];

for (const path of pages) {
  test(`accessibility: ${path}`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
}