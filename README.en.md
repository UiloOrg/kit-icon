# UIcon Icon

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Icon container with consistent sizing and accessibility.

- Category：Basic
- Since：0.1.0

## Install

```bash
pnpm add @uilo/kit-icon
```

Import styles：

```ts
import '@uilo/kit-icon/style.css';
```

## Usage

```vue
<script setup lang="ts">
import { UIcon } from '@uilo/kit-icon';
</script>

<template>
  <div class="example-row">
    <UIcon size="sm" label="Search">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" stroke-linecap="round" />
      </svg>
    </UIcon>
    <UIcon size="md" label="Settings">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="3" />
        <path
          d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"
          stroke-linecap="round"
        />
      </svg>
    </UIcon>
    <UIcon size="lg" label="Done">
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

### Props

| Prop     | Type      | Default | Description                                    |
| -------- | --------- | ------- | ---------------------------------------------- |
| `size?`  | `IconSize | number` | `'md'`                                         | Size token or pixel value. |
| `label?` | `string`  | `—`     | Accessible name; omitted icons are decorative. |
| `spin?`  | `boolean` | `false` | Rotate continuously for loading states.        |

### Slots

| Slot      | Description       |
| --------- | ----------------- |
| `default` | SVG icon content. |

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `StatesDemo.en-US.vue`: States and inherited color
