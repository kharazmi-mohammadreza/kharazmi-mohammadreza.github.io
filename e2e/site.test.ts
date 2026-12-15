import { test, expect } from '@playwright/test';

test.describe('Navigation', () => {
  test('homepage loads and shows site title', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/XWORAZMI/);
    await expect(page.locator('h1')).toContainText(/AI-Assisted/i);
    await expect(page.locator('body')).toContainText('XWORAZMI');
  });

  test('header navigation links exist', async ({ page }) => {
    await page.goto('/');
    const navLinks = page.locator('nav a');
    // On mobile, nav is hidden behind hamburger menu - click to open
    const menuBtn = page.locator('#menu-btn');
    if (await menuBtn.isVisible()) {
      await menuBtn.click();
    }
    await expect(navLinks.first()).toBeVisible();
    await expect(await navLinks.count()).toBeGreaterThan(0);
  });
});

test.describe('Language Switching', () => {
  test('switching to FA shows RTL layout', async ({ page }) => {
    await page.goto('/');
    // Find language switcher
    const langSwitcher = page.locator('[aria-label="language"], [data-testid="language"], .language-switcher');
    if (await langSwitcher.count() > 0) {
      await langSwitcher.last().click();
      await page.waitForURL('**/fa/**');
      await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
      await expect(page.locator('html')).toHaveAttribute('lang', 'fa');
    }
  });

  test('FA insights page is RTL', async ({ page }) => {
    await page.goto('/fa/insights/');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.locator('html')).toHaveAttribute('lang', 'fa');
    await expect(page.locator('h1')).toBeVisible();
  });
});

test.describe('404 Page', () => {
  test('404 page loads with custom message', async ({ page }) => {
    await page.goto('/nonexistent-page-xyz');
    await expect(page).toHaveTitle(/404|not found/i);
    await expect(page.locator('h1')).toContainText(/404|not found|yافت/i);
  });

  test('404 FA page loads', async ({ page }) => {
    await page.goto('/fa/404/');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.locator('html')).toHaveAttribute('lang', 'fa');
    await expect(page.locator('h1')).toBeVisible();
  });
});

test.describe('SEO Metadata', () => {
  test('homepage has canonical URL and meta description', async ({ page }) => {
    await page.goto('/');
    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveAttribute('href', /https?:\/\//);
    const description = page.locator('meta[name="description"]');
    await expect(description).toHaveAttribute('content', /.+/);
  });

  test('homepage has JSON-LD schema', async ({ page }) => {
    await page.goto('/');
    const jsonLd = page.locator('script[type="application/ld+json"]');
    await expect(await jsonLd.count()).toBeGreaterThan(0);
  });

  test('hreflang links present', async ({ page }) => {
    await page.goto('/');
    const hreflang = page.locator('link[rel="alternate"][hreflang]');
    await expect(await hreflang.count()).toBeGreaterThan(0);
  });
});

test.describe('Mobile Layout', () => {
  test('homepage is responsive on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    await expect(page.locator('h1')).toBeVisible();
    const nav = page.locator('nav');
    await expect(nav).toBeVisible();
  });
});
