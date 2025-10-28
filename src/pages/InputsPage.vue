<script setup lang="ts">
import { ref } from 'vue'
import PlaceholderPage from './PlaceholderPage.vue'

const time = ref(null)
const showMenu = ref(false)


const items = [
  { name: 'Apple' },
  { name: 'Banana' },
  { name: 'Grapes' },
  { name: 'Watermelon' },
  { name: 'Strawberry' },
  { name: 'Kiwi' },
]
const selected = ref<Array<typeof items[number]>>(
  ['Apple', 'Kiwi', 'Grapes']
    .map(v => items.find(({ name }) => name === v))
    .filter((v): v is typeof items[number] => !!v)
)

</script>

<template>
  <v-card class="dp-card">
  <PlaceholderPage title="Inputs" description="Form input patterns including validation states and formatting." />

  <v-row class="mt-10">
    <v-col cols="4">
      <v-text-field label="Label" variant="outlined" class="dp-input"/>
    </v-col>
    <v-col cols="4">
      <v-select label="Select" :items="['California', 'Colorado', 'Florida', 'Georgia', 'Texas', 'Wyoming']"
        variant="outlined" class="dp-input"></v-select>
    </v-col>
    <v-col cols="4">
      <v-text-field type="number" label="Input Field" variant="outlined" class="dp-input" />
    </v-col>


    <v-col cols="4">
      <v-autocomplete chips label="Autocomplete" class="dp-input"
        :items="['California', 'Colorado', 'Florida', 'Georgia', 'Texas', 'Wyoming']" multiple
        variant="outlined"></v-autocomplete>
    </v-col>
    <v-col cols="4">
      <v-combobox v-model="selected" variant="outlined" :items="items" item-title="name" item-value="name" class="dp-input"
        label="Combobox" chips closable-chips multiple>
        <template v-slot:chip="{ props }">
          <v-chip v-bind="props" label>
           
            <template v-slot:close>
              <v-icon icon="$close" size="14"></v-icon>
            </template>
          </v-chip>
        </template>
      </v-combobox>
    </v-col>


    <v-col cols="4">
      <v-menu v-model="showMenu" :close-on-content-click="false" activator="parent" min-width="0">
        <template #activator="{ props }">
          <v-text-field v-model="time" label="Picker in menu" prepend-icon="" class="dp-input"
            prepend-inner-icon="mdi-clock-time-four-outline" readonly variant="outlined" v-bind="props" />
        </template>
        <v-time-picker v-model="time"></v-time-picker>
      </v-menu>
    </v-col>
    <v-col cols="4">
      <v-date-input label="Select a date" prepend-icon="" prepend-inner-icon="$calendar" class="dp-input"
        variant="outlined"></v-date-input>
    </v-col>

    <v-col cols="4">
      <v-file-input label="File input" variant="outlined" prepend-icon="" class="dp-input"
        prepend-inner-icon="mdi-paperclip"></v-file-input>

    </v-col>


    <v-col cols="12">
      <v-textarea label="Label" variant="outlined" class="dp-input"></v-textarea>

    </v-col>
  </v-row>
  </v-card>

</template>
