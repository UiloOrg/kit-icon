/** 组件元信息，供文档生成器读取。 */
export const meta = {
  name: 'UIcon',
  category: 'basic',
  since: '0.1.1',
  i18n: {
    'zh-CN': {
      title: '图标',
      description: '统一图标尺寸与可访问性；内置常用预置图标，也支持 SVG 插槽自定义。',
    },
    'en-US': {
      title: 'Icon',
      description:
        'Icon container with consistent sizing and accessibility, bundling preset icons and supporting custom SVG slots.',
    },
  },
} as const;
