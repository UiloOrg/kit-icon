import { defineUiloConfig } from '@uilo/config/docs';
import { component } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: component,
  docs: {
    package: {
      kind: 'component',
      name: 'UIcon',
      slug: 'icon',
      siteId: 'kit',
      sitePath: 'components/icon',
      category: { 'zh-CN': '基础', 'en-US': 'Basic' },
      since: '0.1.1',
      readmeBanner: {
        light: './assets/uilo-kit-lockup.svg',
        dark: './assets/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
