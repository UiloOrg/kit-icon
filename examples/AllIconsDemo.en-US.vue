<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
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
      <UButton
        variant="ghost"
        class="all-icons__button"
        :aria-label="`Copy ${name}`"
        @click="copy(name)"
      >
        <UIcon size="lg"><component :is="icon" /></UIcon>
        <span class="all-icons__name">{{ copied === name ? 'Copied' : name }}</span>
      </UButton>
    </li>
  </ul>
</template>

<style scoped>
.all-icons {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(var(--uilo-size-120), 100%), 1fr));
  gap: var(--uilo-space-2);
  margin: 0;
  padding: 0;
  list-style: none;
}

.all-icons__item {
  display: flex;
  min-width: 0;
}

.all-icons__button {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  gap: var(--uilo-space-2);
  height: auto;
  padding: var(--uilo-space-3);
  border: var(--uilo-size-1) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: transparent;
  color: var(--uilo-color-text-primary);
  white-space: normal;
}

.all-icons__button:hover {
  border-color: var(--uilo-color-action-primary);
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-primary);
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
