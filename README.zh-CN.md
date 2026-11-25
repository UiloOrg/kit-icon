# UIcon 图标

[English](https://github.com/UiloOrg/kit-icon/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

统一图标尺寸与可访问性；内置常用预置图标，也支持 SVG 插槽自定义。

- 分类：基础
- 起始版本：0.1.1
- 仓库：[UiloOrg/kit-icon](https://github.com/UiloOrg/kit-icon)

## 安装

```bash
pnpm add @uilo/kit-icon
```

## 使用

```vue
<script setup lang="ts">
import { UIcon } from '@uilo/kit-icon';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">基础图标</h3>
      <UIcon name="search" label="搜索" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">预设图标</h3>
      <UIcon name="settings" label="设置" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">状态图标</h3>
      <UIcon name="check" label="完成" />
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-4);
  color: var(--uilo-color-text-primary);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

## 示例

- `BasicDemo.vue`：基础用法
- `AllIconsDemo.vue`：全部图标
- `PresetDemo.vue`：预设图标
- `StatesDemo.vue`：状态图标

## API

### 属性

| 属性     | 类型                 | 默认值      | 说明                                                        |
| -------- | -------------------- | ----------- | ----------------------------------------------------------- |
| `size?`  | `IconSize \| number` | `'md'`      | 尺寸档位或像素值；档位未传入时跟随全局配置，未配置回退 md。 |
| `name?`  | `IconName`           | `undefined` | 预置图标名称；使用插槽时可省略。                            |
| `label?` | `string`             | `—`         | 可访问名称；不传时按装饰性图标处理（aria-hidden）。         |
| `spin?`  | `boolean`            | `false`     | 是否旋转，用于加载态。                                      |

### 插槽

| 插槽      | 参数 | 说明                                     |
| --------- | ---- | ---------------------------------------- |
| `default` | —    | 自定义 SVG 图标内容；提供后覆盖 `name`。 |

### 类型定义

#### `IconSize`

图标尺寸档位，对应 16 / 20 / 24px。

```ts
'sm' | 'md' | 'lg';
```

#### `IconName`

预置图标名称。

```ts
keyof typeof ICON_PATHS
```
