# UIcon 图标

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

统一图标尺寸与可访问性，内容由 SVG 插槽提供。

- 分类：基础
- 起始版本：0.1.0

## 安装

```bash
pnpm add @uilo/kit-icon
```

按需引入样式：

```ts
import '@uilo/kit-icon/style.css';
```

## 使用

```vue
<script setup lang="ts">
import { UIcon } from '@uilo/kit-icon';
</script>

<template>
  <div class="example-row">
    <UIcon size="sm" label="搜索">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" stroke-linecap="round" />
      </svg>
    </UIcon>
    <UIcon size="md" label="设置">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="3" />
        <path
          d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"
          stroke-linecap="round"
        />
      </svg>
    </UIcon>
    <UIcon size="lg" label="完成">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="m5 12 4.5 4.5L19 7" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </UIcon>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-4);
}
</style>
```

## API

### 属性

| 属性     | 类型      | 默认值  | 说明                                                |
| -------- | --------- | ------- | --------------------------------------------------- |
| `size?`  | `IconSize | number` | `'md'`                                              | 尺寸档位或像素值。 |
| `label?` | `string`  | `—`     | 可访问名称；不传时按装饰性图标处理（aria-hidden）。 |
| `spin?`  | `boolean` | `false` | 是否旋转，用于加载态。                              |

### 插槽

| 插槽      | 说明           |
| --------- | -------------- |
| `default` | SVG 图标内容。 |

## 示例

- `BasicDemo.vue`：基础用法
- `StatesDemo.vue`：状态
