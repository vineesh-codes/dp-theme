<script setup lang="ts">
import PlaceholderPage from './PlaceholderPage.vue'
import { ref } from 'vue'
const radios = ref('one')
</script>

<template>
  <PlaceholderPage
    title="Radio buttons"
    description="Radio button usage, alignment, and accessibility considerations."
  />

  <v-container fluid>
    <p>Selected Button: {{ radios }}</p>
    <v-radio-group v-model="radios">
      <v-radio label="Option One" value="one"></v-radio>
      <v-radio label="Option 2 (string)" value="2"></v-radio>
      <v-radio :value="3" label="Option 3 (integer)"></v-radio>
    </v-radio-group>
  </v-container>

</template>
