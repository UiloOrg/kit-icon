import type { Props as UIconProps, Slots as UIconSlots } from './UIcon.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UIcon?: UiloComponentDefault<UIconProps, object, UIconSlots>;
  }
}
