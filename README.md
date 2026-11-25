# UIcon Icon

English | [简体中文](https://github.com/UiloOrg/kit-icon/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Icon container with consistent sizing and accessibility, bundling preset icons and supporting custom SVG slots.

- Category：Basic
- Since：0.1.1
- Repository：[UiloOrg/kit-icon](https://github.com/UiloOrg/kit-icon)

## Install

```bash
pnpm add @uilo/kit-icon
```

## Usage

```vue
<script setup lang="ts">
import { UIcon } from '@uilo/kit-icon';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Basic icon</h3>
      <UIcon name="search" label="Search" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Preset icon</h3>
      <UIcon name="settings" label="Settings" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">State icon</h3>
      <UIcon name="check" label="Done" />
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

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `AllIconsDemo.en-US.vue`: All preset icons
- `PresetDemo.en-US.vue`: Preset icons
- `StatesDemo.en-US.vue`: State icons

## API

### Props

| Prop     | Type                 | Default     | Description                                                          |
| -------- | -------------------- | ----------- | -------------------------------------------------------------------- |
| `size?`  | `IconSize \| number` | `'md'`      | Size token or pixel value; falls back to the global config, then md. |
| `name?`  | `IconName`           | `undefined` | Preset icon name; omit when using the slot.                          |
| `label?` | `string`             | `—`         | Accessible name; omitted icons are decorative.                       |
| `spin?`  | `boolean`            | `false`     | Rotate continuously for loading states.                              |

### Slots

| Slot      | Payload | Description                                |
| --------- | ------- | ------------------------------------------ |
| `default` | —       | Custom SVG icon content; overrides `name`. |

### Type definitions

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
