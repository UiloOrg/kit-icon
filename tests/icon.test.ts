import { UiloConfigProvider } from '@uilo/kit-config';
import { h } from 'vue';
import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import { ICON_PATHS, UIcon, UIconSearch, iconRegistry } from '../src';

const svg = '<svg viewBox="0 0 16 16"><path d="M0 0h16v16H0z" /></svg>';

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
    expect(mount(UIcon, { props: { size: 'sm' } }).attributes('style')).toContain(
      'var(--uilo-size-16)',
    );
    expect(mount(UIcon, { props: { size: 'lg' } }).attributes('style')).toContain(
      'var(--uilo-size-24)',
    );
  });

  it('支持像素尺寸与旋转态', () => {
    const wrapper = mount(UIcon, { props: { size: 32, spin: true } });
    expect(wrapper.attributes('style')).toContain('calc(32 * var(--uilo-unit))');
    expect(wrapper.classes()).toContain('is-spin');
  });

  it('支持颜色与描边宽度', () => {
    const wrapper = mount(UIcon, { props: { color: '#22c55e', strokeWidth: 1.5 } });
    expect(wrapper.attributes('style')).toContain('color: rgb(34, 197, 94)');
    expect(wrapper.attributes('style')).toContain('--u-icon-stroke-width: 1.5');
    expect(wrapper.classes()).toContain('has-stroke-width');
  });

  it('name 渲染预置图标', () => {
    const wrapper = mount(UIcon, { props: { name: 'search' } });
    const preset = wrapper.find('svg');
    expect(preset.exists()).toBe(true);
    expect(preset.attributes('viewBox')).toBe('0 0 24 24');
    expect(preset.attributes('stroke')).toBe('currentColor');
    expect(preset.attributes('stroke-width')).toBe('2');
    expect(preset.findAll('path')).toHaveLength(ICON_PATHS.search.length);
  });

  it('插槽覆盖 name', () => {
    const wrapper = mount(UIcon, { props: { name: 'search' }, slots: { default: svg } });
    expect(wrapper.findAll('svg')).toHaveLength(1);
    expect(wrapper.find('svg').attributes('viewBox')).toBe('0 0 16 16');
  });
});

describe('预置图标', () => {
  it('具名组件可独立使用并透传可访问名称', () => {
    const wrapper = mount(UIconSearch, { attrs: { 'aria-label': '搜索' } });
    expect(wrapper.attributes('role')).toBe('img');
    expect(wrapper.attributes('aria-label')).toBe('搜索');
    expect(wrapper.attributes('aria-hidden')).toBeUndefined();
  });

  it('注册表覆盖全部预置名称且路径非空', () => {
    expect(Object.keys(iconRegistry).sort()).toEqual(Object.keys(ICON_PATHS).sort());
    for (const paths of Object.values(ICON_PATHS)) {
      expect(paths.length).toBeGreaterThan(0);
    }
  });

  it('未显式传 size 时跟随全局配置', () => {
    const wrapper = mount(UiloConfigProvider, {
      props: { config: { size: 'lg' } },
      slots: { default: () => h(UIcon) },
    });
    expect(wrapper.find('.u-icon').attributes('style')).toContain('var(--uilo-size-24)');
  });
});
