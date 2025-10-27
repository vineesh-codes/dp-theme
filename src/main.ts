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
// Vuetify Labs components (register globally)
import { VDateInput } from 'vuetify/labs/VDateInput'
import { VNumberInput } from 'vuetify/labs/VNumberInput'
import { VTimePicker } from 'vuetify/labs/VTimePicker'

const vuetify = createVuetify({
  components: { ...components, VDateInput, VNumberInput, VTimePicker },
  directives,
  
})

createApp(App)
  .use(vuetify)
  .mount('#app')
