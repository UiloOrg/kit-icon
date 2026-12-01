import { createApp, defineComponent, h } from 'vue';

import AllIconsDemo from '../../examples/AllIconsDemo.vue';
import BasicDemo from '../../examples/BasicDemo.vue';
import PresetDemo from '../../examples/PresetDemo.vue';
import StatesDemo from '../../examples/StatesDemo.vue';

const App = defineComponent({
  setup() {
    return () =>
      h('main', { class: 'e2e-page' }, [
        h('section', { id: 'basic' }, [h(BasicDemo)]),
        h('section', { id: 'states' }, [h(StatesDemo)]),
        h('section', { id: 'preset' }, [h(PresetDemo)]),
        h('section', { id: 'all-icons' }, [h(AllIconsDemo)]),
      ]);
  },
});

createApp(App).mount('#app');
