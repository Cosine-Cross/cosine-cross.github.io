import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import '@fontsource-variable/newsreader/index.css'
import '@fontsource-variable/noto-sans-sc/index.css'
import '@fontsource-variable/noto-serif-sc/index.css'
import './style.css'
import Layout from './Layout.vue'
import HomePage from './components/HomePage.vue'
import NotesIndex from './components/NotesIndex.vue'
import FileLibrary from './components/FileLibrary.vue'
import AboutPage from './components/AboutPage.vue'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('HomePage', HomePage)
    app.component('NotesIndex', NotesIndex)
    app.component('FileLibrary', FileLibrary)
    app.component('AboutPage', AboutPage)
  }
} satisfies Theme
