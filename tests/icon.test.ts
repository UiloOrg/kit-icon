import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import { UIcon } from '../src';

const svg = '<svg viewBox="0 0 24 24"><path d="M0 0h24v24H0z" /></svg>';

describe('UIcon', () => {
  it('默认装饰性图标不进入可访问树', () => {
    const wrapper = mount(UIcon, { slots: { default: svg } });
    expect(wrapper.attributes('aria-hidden')).toBe('true');
    expect(wrapper.attributes('role')).toBeUndefined();
  });

  it('提供 label 时作为图片暴露给辅助技术', () => {
    const wrapper = mount(UIcon, { props: { label: '设置' }, slots: { default: svg } });
    expect(wrapper.attributes('role')).toBe('img');
    expect(wrapper.attributes('aria-label')).toBe('设置');
    expect(wrapper.attributes('aria-hidden')).toBeUndefined();
  });

  it('尺寸档位映射到 16 / 20 / 24px', () => {
    expect(mount(UIcon, { props: { size: 'sm' } }).attributes('style')).toContain('16px');
    expect(mount(UIcon, { props: { size: 'lg' } }).attributes('style')).toContain('24px');
  });

  it('支持像素尺寸与旋转态', () => {
    const wrapper = mount(UIcon, { props: { size: 32, spin: true } });
    expect(wrapper.attributes('style')).toContain('32px');
    expect(wrapper.classes()).toContain('is-spin');
  });
});
