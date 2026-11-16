<script setup lang="ts">
import { UIcon } from '@uilo/kit-icon';
</script>

<template>
  <div class="example-row">
    <UIcon label="Loading" spin>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="9" opacity="0.25" />
        <path d="M21 12a9 9 0 0 0-9-9" stroke-linecap="round" />
      </svg>
    </UIcon>
    <span class="example-text">Inherits the current text color</span>
    <UIcon :size="32" label="Done">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="m5 12 4.5 4.5L19 7" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </UIcon>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-3);
  color: var(--uilo-color-action-primary);
}

.example-text {
  font-size: var(--uilo-font-size-13);
}
</style>
