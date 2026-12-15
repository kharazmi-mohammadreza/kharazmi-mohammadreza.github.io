import { test, expect } from '@playwright/test';

test('all images load without error', async ({ page }) => {
  await page.goto('/');
  const images = page.locator('img');
  const count = await images.count();
  for (let i = 0; i < count; i++) {
    const img = images.nth(i);
    const naturalWidth = await img.evaluate((el: HTMLImageElement) => el.naturalWidth);
    expect(naturalWidth).toBeGreaterThan(0);
  }
});

test('external links have proper rel attributes', async ({ page }) => {
  await page.goto('/contact/');
  const links = page.locator('a[href^="https://"]');
  const count = await links.count();
  for (let i = 0; i < count; i++) {
    const link = links.nth(i);
    const href = await link.getAttribute('href');
    const rel = await link.getAttribute('rel');
    expect(href).toMatch(/^https?:\/\//);
    expect(rel).toContain('noopener');
    expect(rel).toContain('noreferrer');
  }
});