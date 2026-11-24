<script setup lang="ts">
import { useComponentSize } from '@uilo/kit-config';
import { computed } from 'vue';

import { iconRegistry } from './registry';

import type { IconSize, Props, Slots } from './icon.types';

const props = withDefaults(defineProps<Props>(), {
  spin: false,
});
defineSlots<Slots>();

const SIZES: Record<IconSize, string> = {
  sm: '16px',
  md: '20px',
  lg: '24px',
};

const size = useComponentSize(props as unknown as { size?: string }, ['sm', 'md', 'lg']);

const dimension = computed(() =>
  typeof props.size === 'number' ? `${props.size}px` : SIZES[size.value],
);

const preset = computed(() => (props.name ? iconRegistry[props.name] : null));
</script>

<template>
  <span
    class="u-icon"
    :class="{ 'is-spin': spin }"
    :style="{ width: dimension, height: dimension }"
    :role="label ? 'img' : undefined"
    v-bind="label ? { 'aria-label': label } : {}"
    :aria-hidden="label ? undefined : 'true'"
  >
    <slot>
      <component :is="preset" v-if="preset" />
    </slot>
  </span>
</template>

<style scoped>
.u-icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  color: inherit;
  line-height: var(--uilo-line-height-none);
  vertical-align: middle;
}

.u-icon :deep(svg) {
  display: block;
  width: 100%;
  height: 100%;
}

.u-icon.is-spin {
  animation: u-icon-spin var(--uilo-duration-slow) linear infinite;
}

@keyframes u-icon-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .u-icon.is-spin {
    animation: none;
  }
}
</style>
