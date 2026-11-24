import type { IconName } from './presets';

/** 图标尺寸档位，对应 16 / 20 / 24px。 */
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
}

/** 图标容器插槽。 */
export interface Slots {
  /** 自定义 SVG 图标内容；提供后覆盖 `name`。 */
  default?: () => unknown;
}

export type { IconName };
