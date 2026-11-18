# UIcon Icon

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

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
import { UIcon, iconRegistry } from '@uilo/kit-icon';

const icons = Object.entries(iconRegistry);
</script>

<template>
  <ul class="all-icons">
    <li v-for="[name, icon] in icons" :key="name" class="all-icons__item">
      <UIcon size="lg"><component :is="icon" /></UIcon>
      <span class="all-icons__name">{{ name }}</span>
    </li>
  </ul>
</template>

<style scoped>
.all-icons {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: var(--uilo-space-2);
  margin: 0;
  padding: 0;
  list-style: none;
}

.all-icons__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--uilo-space-2);
  padding: var(--uilo-space-3);
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  color: var(--uilo-color-text);
}

.all-icons__name {
  font-size: var(--uilo-font-size-12);
  color: var(--uilo-color-text-secondary);
  word-break: break-all;
  text-align: center;
}
</style>
```

## Examples

- `AllIconsDemo.en-US.vue`: All preset icons
- `BasicDemo.en-US.vue`: Basic usage
- `PresetDemo.en-US.vue`: PresetDemo
- `StatesDemo.en-US.vue`: States and inherited color

## API

### Props

| Prop     | Type       | Default     | Description                                    |
| -------- | ---------- | ----------- | ---------------------------------------------- |
| `size?`  | `IconSize  | number`     | `'md'`                                         | Size token or pixel value. |
| `name?`  | `IconName` | `undefined` | Preset icon name; omit when using the slot.    |
| `label?` | `string`   | `—`         | Accessible name; omitted icons are decorative. |
| `spin?`  | `boolean`  | `false`     | Rotate continuously for loading states.        |

### Slots

| Slot      | Description                                |
| --------- | ------------------------------------------ |
| `default` | Custom SVG icon content; overrides `name`. |
