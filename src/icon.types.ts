/** 图标尺寸档位，对应 16 / 20 / 24px。 */
export type IconSize = 'sm' | 'md' | 'lg';

/** 图标容器属性。 */
export interface Props {
  /**
   * 尺寸档位或像素值。
   * @default 'md'
   * @en Size token or pixel value.
   */
  size?: IconSize | number;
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
  /** SVG 图标内容。 */
  default: () => unknown;
}
