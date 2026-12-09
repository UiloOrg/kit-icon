<script lang="ts">
import type { IconName } from './presets';

/**
 * 图标尺寸档位，对应 16 / 20 / 24px。
 * @en Icon size, corresponding to 16 / 20 / 24px.
 */
export type IconSize = 'sm' | 'md' | 'lg';

/** 图标容器属性。 */
export interface Props {
  /**
   * 尺寸档位或像素值；档位未传入时跟随全局配置，未配置回退 md。
   * @default 'md'
   * @en Size token or pixel value; falls back to the global config, then md.
   */
  size?: IconSize | number;
  /**
   * 预置图标名称；使用插槽时可省略。
   * @default undefined
   * @en Preset icon name; omit when using the slot.
   */
  name?: IconName;
  /**
   * 可访问名称；不传时按装饰性图标处理（aria-hidden）。
   * @en Accessible name; omitted icons are decorative.
   */
  label?: string;
  /**
   * 是否旋转，用于加载态。
   * @default false
   * @en Rotate continuously for loading states.
   */
  spin?: boolean;
  /**
   * 图标颜色；不传时继承当前文字颜色。
   * @en Icon color; inherits the current text color when omitted.
   */
  color?: string;
  /**
   * SVG 描边宽度；不传时保留图标自身设置。
   * @en SVG stroke width; keeps the icon default when omitted.
   */
  strokeWidth?: number | string;
}

/** 图标容器插槽。 */
export interface Slots {
  /** 自定义 SVG 图标内容；提供后覆盖 `name`。 */
  default?: () => unknown;
}

export type { IconName };
</script>

<script setup lang="ts">
import { useComponentSize, useComponentProps } from '@uilo/kit-config';
import { px } from '@uilo/kit-unit';
import { computed } from 'vue';

import { iconRegistry } from './registry';

const rawProps = withDefaults(defineProps<Props>(), {
  spin: false,
  color: '',
});
const props = useComponentProps('UIcon', rawProps);
defineSlots<Slots>();

const SIZES: Record<IconSize, string> = {
  sm: 'var(--uilo-size-16)',
  md: 'var(--uilo-size-20)',
  lg: 'var(--uilo-size-24)',
};

const resolvedSize = useComponentSize(
  props as unknown as { size?: string },
  ['sm', 'md', 'lg'],
  'UIcon',
);

const dimension = computed(() =>
  typeof props.size === 'number' ? px(props.size) : SIZES[resolvedSize.value],
);

const preset = computed(() => (props.name ? iconRegistry[props.name] : null));

const rootStyle = computed(() => {
  const style: Record<string, string> = {
    width: dimension.value,
    height: dimension.value,
  };
  if (props.color) style.color = props.color;
  if (props.strokeWidth !== undefined) {
    style['--u-icon-stroke-width'] = String(props.strokeWidth);
  }
  return style;
});
</script>

<template>
  <span
    class="u-icon"
    :class="{ 'is-spin': spin, 'has-stroke-width': strokeWidth !== undefined }"
    :style="rootStyle"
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

.u-icon.has-stroke-width :deep(svg) {
  stroke-width: var(--u-icon-stroke-width);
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
