import { createApp, h } from 'vue';

import AllIconsDemo from '../../examples/AllIconsDemo.vue';
import PresetDemo from '../../examples/PresetDemo.vue';

createApp({ render: () => h('div', [h(PresetDemo), h(AllIconsDemo)]) }).mount('#app');
