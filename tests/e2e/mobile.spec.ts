import { expect, test } from '@playwright/test';

import {
  captureFor,
  checkLayout,
  checkSpecial,
  checkTouchAndFont,
  hasFontAudit,
  hasSpecialAudit,
  hasTouchAudit,
  openMobilePage,
} from '../../../../../tests/mobile/audit';

test.use({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  hasTouch: true,
});

test('移动端 · 布局：无横向溢出', async ({ page }, testInfo) => {
  await openMobilePage(expect, page);
  await checkLayout(expect, page, 'icon');
  await captureFor(page, testInfo, '.u-icon', '01-layout');
});

test('移动端 · 触控与输入字号：≥44px / ≥16px', async ({ page }, testInfo) => {
  test.skip(!hasTouchAudit('icon') && !hasFontAudit('icon'), '该组件不包含可交互控件或输入');
  await openMobilePage(expect, page);
  await checkTouchAndFont(expect, page, 'icon');
  await captureFor(page, testInfo, '.u-icon', '02-touch');
});

test('移动端 · 组件专项行为', async ({ page }, testInfo) => {
  test.skip(!hasSpecialAudit('icon'), '该组件无移动端专项行为');
  await openMobilePage(expect, page);
  await checkSpecial(expect, page, 'icon');
  await captureFor(page, testInfo, '.u-icon', '03-special');
});

test('移动端 · 示例排版：标题不被挤压换行', async ({ page }, testInfo) => {
  await openMobilePage(expect, page);
  const wrapped = await page.evaluate(() => {
    const rows: { text: string; lines: number }[] = [];
    for (const element of document.querySelectorAll<HTMLElement>('.demo-item__title')) {
      if (element.getBoundingClientRect().width === 0) continue;
      const range = document.createRange();
      range.selectNodeContents(element);
      const tops = new Set([...range.getClientRects()].map((rect) => Math.round(rect.top)));
      if (tops.size > 1) rows.push({ text: element.textContent ?? '', lines: tops.size });
    }
    return rows;
  });
  expect(wrapped, `示例标题被挤压换行：${JSON.stringify(wrapped)}`).toEqual([]);
  await captureFor(page, testInfo, '#basic', '04-example-layout');
});
