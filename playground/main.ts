import 'ant-design-vue/dist/reset.css' // before the library's CSS, as in the apps
import '../src/css/fonts.css'
import '../src/css/tokens.css'
import '../src/css/base.css' // style.css includes it
import '../src/css/ant.css'
import '../src/css/components.css'
import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import { setupTheme } from '../src'
import App from './App.vue'
import Cards from './Cards.vue'
import Charts from './Charts.vue'
import EditorPage from './EditorPage.vue'
import Feedback from './Feedback.vue'
import Forms from './Forms.vue'
import List from './List.vue'
import Overlays from './Overlays.vue'
import Navigation from './Navigation.vue'
import States from './States.vue'

setupTheme('ary-ui.theme')
createApp(App)
  .use(createRouter({ history: createWebHashHistory(), routes: [
    { path: '/', component: List }, { path: '/forms', component: Forms }, { path: '/states', component: States },
    { path: '/cards', component: Cards }, { path: '/charts', component: Charts }, { path: '/editor', component: EditorPage },
    { path: '/feedback', component: Feedback },
    { path: '/overlays', component: Overlays },
    { path: '/navigation', component: Navigation },
  ] }))
  .mount('#app')
