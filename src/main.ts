import { createApp } from 'vue'
import './assets/styles/main.scss'
import './assets/styles/tailwind.css'
import '@mdi/font/css/materialdesignicons.css'
import App from './App.vue'

// Vuetify setup
// @ts-ignore: no type declarations for vuetify styles in this project
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

const vuetify = createVuetify({ components, directives })

createApp(App)
  .use(vuetify)
  .mount('#app')
