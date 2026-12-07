<script setup lang="ts">
import { UIcon } from '@uilo/kit-icon';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Loading state</h3>
      <UIcon name="refresh" spin size="lg" label="Loading" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Done state</h3>
      <UIcon name="check" size="lg" label="Done" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Inherits text color</h3>
      <span class="color-row">
        <span class="color-sample is-success">
          <UIcon name="check" size="lg" />
          <span>Success</span>
        </span>
        <span class="color-sample is-danger">
          <UIcon name="close" size="lg" />
          <span>Error</span>
        </span>
      </span>
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(var(--uilo-size-160), 100%), 1fr));
  gap: var(--uilo-space-4);
  color: var(--uilo-color-text-primary);
}

.color-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-3);
}

.color-sample {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-1);
  font-size: var(--uilo-font-size-13);
}

.color-sample.is-success {
  color: var(--uilo-color-state-success);
}

.color-sample.is-danger {
  color: var(--uilo-color-state-danger);
}

.demo-item {
  display: grid;
  justify-items: start;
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
