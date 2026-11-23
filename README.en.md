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
import { copyText } from '@uilo/kit-clipboard';
import { onBeforeUnmount, ref } from 'vue';

import { UIcon, iconRegistry } from '@uilo/kit-icon';

const icons = Object.entries(iconRegistry);
const copied = ref('');
let timer: ReturnType<typeof setTimeout> | null = null;

const copy = async (name: string): Promise<void> => {
  try {
    await copyText(name);
    copied.value = name;
  } catch {
    copied.value = '';
    return;
  }
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => {
    copied.value = '';
  }, 1500);
};

onBeforeUnmount(() => {
  if (timer) clearTimeout(timer);
});
</script>

<template>
  <ul class="all-icons">
    <li v-for="[name, icon] in icons" :key="name" class="all-icons__item">
      <button
        type="button"
        class="all-icons__button"
        :aria-label="`Copy ${name}`"
        @click="copy(name)"
      >
        <UIcon size="lg"><component :is="icon" /></UIcon>
        <span class="all-icons__name">{{ copied === name ? 'Copied' : name }}</span>
      </button>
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
}

.all-icons__button {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  gap: var(--uilo-space-2);
  padding: var(--uilo-space-3);
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: transparent;
  color: var(--uilo-color-text);
  cursor: pointer;
}

.all-icons__button:hover {
  border-color: var(--uilo-color-action-primary);
  background: var(--uilo-color-bg-subtle);
}

.all-icons__button:focus-visible {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-focus-ring-offset);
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
