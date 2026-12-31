import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import HomePage from './HomePage.vue'
import DownloadsHub from './DownloadsHub.vue'
import GiscusFeedback from './GiscusFeedback.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('HomePage', HomePage)
    app.component('DownloadsHub', DownloadsHub)
    app.component('GiscusFeedback', GiscusFeedback)
  },
} satisfies Theme
