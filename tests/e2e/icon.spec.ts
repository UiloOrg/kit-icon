import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('icon：预置、全量、颜色与描边', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);

  const basic = page.locator('#basic');
  await expect(basic.locator('.u-icon')).toHaveCount(5);
  await expect(basic.getByRole('img', { name: '搜索' })).toHaveCount(1);
  const colored = basic.getByRole('img', { name: '收藏' });
  await expect(colored).toHaveAttribute('style', /--uilo-color-state-danger/);
  const stroked = basic.getByRole('img', { name: '星标' });
  await expect(stroked).toHaveClass(/has-stroke-width/);
  await expect(stroked.locator('svg')).toHaveCount(1);
  await captureStep(page, testInfo, '01-basic');

  const states = page.locator('#states');
  await expect(states.locator('.u-icon.is-spin')).toHaveCount(1);
  await captureStep(page, testInfo, '02-states');

  const preset = page.locator('#preset');
  await expect(preset.locator('.u-icon')).toHaveCount(8);
  await expect(preset.locator('svg')).toHaveCount(11);
  await captureStep(page, testInfo, '03-preset');

  const allIcons = page.locator('#all-icons');
  const itemCount = await allIcons.locator('.all-icons__item').count();
  expect(itemCount).toBeGreaterThan(50);
  await expect(allIcons.locator('svg')).toHaveCount(itemCount);
  await captureStep(page, testInfo, '04-all-icons', { fullPage: true });

  expect(errors).toEqual([]);
});
