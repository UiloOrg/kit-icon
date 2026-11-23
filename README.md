# UIcon 图标

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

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
        :aria-label="`复制 ${name}`"
        @click="copy(name)"
      >
        <UIcon size="lg"><component :is="icon" /></UIcon>
        <span class="all-icons__name">{{ copied === name ? '已复制' : name }}</span>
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

## 示例

- `AllIconsDemo.vue`：AllIconsDemo
- `BasicDemo.vue`：基础用法
- `PresetDemo.vue`：PresetDemo
- `StatesDemo.vue`：状态

## API

### 属性

| 属性     | 类型       | 默认值      | 说明                                                |
| -------- | ---------- | ----------- | --------------------------------------------------- |
| `size?`  | `IconSize  | number`     | `'md'`                                              | 尺寸档位或像素值。 |
| `name?`  | `IconName` | `undefined` | 预置图标名称；使用插槽时可省略。                    |
| `label?` | `string`   | `—`         | 可访问名称；不传时按装饰性图标处理（aria-hidden）。 |
| `spin?`  | `boolean`  | `false`     | 是否旋转，用于加载态。                              |

### 插槽

| 插槽      | 说明                                     |
| --------- | ---------------------------------------- |
| `default` | 自定义 SVG 图标内容；提供后覆盖 `name`。 |
