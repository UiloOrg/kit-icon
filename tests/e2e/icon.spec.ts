import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('icon：预置图标与全量列表', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);
  await expect(page.locator('.all-icons__item')).toHaveCount(53);
  await expect(page.locator('.all-icons svg')).toHaveCount(53);
  await captureStep(page, testInfo, '01-preset');
  await captureStep(page, testInfo, '02-all-icons', { fullPage: true });
  expect(errors).toEqual([]);
});
