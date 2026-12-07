<script setup lang="ts">
import { UIcon } from '@uilo/kit-icon';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">基础图标</h3>
      <UIcon name="search" label="搜索" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">预设图标</h3>
      <UIcon name="settings" label="设置" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">状态图标</h3>
      <UIcon name="check" label="完成" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">自定义颜色</h3>
      <UIcon name="heart" size="lg" color="var(--uilo-color-state-danger)" label="收藏" />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">描边宽度</h3>
      <UIcon name="star" size="lg" :stroke-width="1.5" label="星标" />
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
