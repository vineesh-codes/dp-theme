<script setup lang="ts">
import { ref } from 'vue'
import PlaceholderPage from './PlaceholderPage.vue'

const time = ref(null)
const showMenu = ref(false)

</script>

<template>
  <PlaceholderPage
    title="Inputs"
    description="Form input patterns including validation states and formatting."
  />

  <v-row  class="mt-10">
    <v-col cols="4">
      <v-text-field label="Label" variant="outlined" />
    </v-col>
    <v-col cols="4">
      <v-select
  label="Select"
  :items="['California', 'Colorado', 'Florida', 'Georgia', 'Texas', 'Wyoming']"
  variant="outlined"
></v-select>
    </v-col>
    <v-col cols="4">
     <v-number-input
  :reverse="false"
  controlVariant="stacked"
  label="Input Field"
  :hideInput="false"
  :inset="false"
  variant="outlined"
></v-number-input>
    </v-col>

    <v-col cols="4">
      <v-text-field
          :model-value="time"
          label="Picker in menu"
          prepend-icon=""
           prepend-inner-icon="mdi-clock-time-four-outline"
          readonly
           variant="outlined"
        >
          <v-menu
            v-model="showMenu"
            :close-on-content-click="false"
            activator="parent"
            min-width="0"
          >
            <v-time-picker v-model="time"></v-time-picker>
          </v-menu>
        </v-text-field>
    </v-col>
    <v-col cols="4">
       <v-date-input
        label="Select a date"
        prepend-icon=""
        prepend-inner-icon="$calendar"
        variant="outlined"
      ></v-date-input>
    </v-col>

<v-col cols="4">
  <v-file-input label="File input" variant="outlined" prepend-icon=""  prepend-inner-icon="mdi-paperclip"></v-file-input>

    </v-col>


    <v-col cols="12">
      <v-textarea label="Label" variant="outlined"></v-textarea>

    </v-col>
  </v-row>

</template>
