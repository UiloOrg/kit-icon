<script setup lang="ts">
import { UIcon, UIconRefresh, UIconSearch, UIconSettings } from '@uilo/kit-icon';
</script>

<template>
  <div class="preset-demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Preset icon</h3>
      <div class="preset-demo__row">
        <UIcon name="search" size="lg" label="Search" />
        <UIcon name="settings" size="lg" label="Settings" />
        <UIcon name="close" size="lg" label="Close" />
        <UIcon name="user" size="lg" label="User" />
        <UIcon name="check" size="lg" label="Done" />
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Named import</h3>
      <div class="preset-demo__row">
        <UIconSearch :size="24" aria-label="Named import" />
        <UIconSettings :size="32" />
        <UIconRefresh spin :size="24" />
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Pixel size</h3>
      <div class="preset-demo__row preset-demo__row--muted">
        <UIcon name="star" :size="20" />
        <UIcon name="heart" :size="20" />
        <UIcon name="bell" :size="20" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.preset-demo {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-4);
}

.preset-demo__row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-4);
}

.preset-demo__row--muted {
  color: var(--uilo-color-text-secondary);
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
