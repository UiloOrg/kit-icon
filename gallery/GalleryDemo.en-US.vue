<script setup lang="ts">
import { UIcon } from '@uilo/kit-icon';
</script>

<template>
  <div class="gallery-icons">
    <UIcon label="Search">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" stroke-linecap="round" />
      </svg>
    </UIcon>
    <UIcon label="Settings">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3" stroke-linecap="round" />
      </svg>
    </UIcon>
    <UIcon label="Done">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="m5 12 4.5 4.5L19 7" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </UIcon>
  </div>
</template>

<style scoped>
.gallery-icons {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-3);
  color: var(--uilo-color-text-primary);
}
</style>
