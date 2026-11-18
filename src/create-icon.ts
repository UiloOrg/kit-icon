import { defineComponent, h, type Component } from 'vue';

/**
 * 由路径数据生成预置图标组件：24×24 网格、2px 描边、圆角端点，颜色继承 `currentColor`。
 * @param name 组件名。
 * @param paths 路径 `d` 列表。
 */
export const createIcon = (name: string, paths: readonly string[]): Component =>
  defineComponent({
    name,
    inheritAttrs: false,
    setup(_, { attrs }) {
      return () => {
        const labelled = Boolean(
          attrs['aria-label'] ?? attrs['aria-labelledby'] ?? attrs.role === 'img',
        );
        return h(
          'svg',
          {
            ...attrs,
            viewBox: '0 0 24 24',
            width: '1em',
            height: '1em',
            fill: 'none',
            stroke: 'currentColor',
            'stroke-width': 2,
            'stroke-linecap': 'round',
            'stroke-linejoin': 'round',
            focusable: 'false',
            role: attrs.role ?? (labelled ? 'img' : undefined),
            'aria-hidden': labelled ? undefined : 'true',
          },
          paths.map((d) => h('path', { d, key: d })),
        );
      };
    },
  });
