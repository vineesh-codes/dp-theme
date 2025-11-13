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
    
      <v-radio-group v-model="radios" class="dp-radio-group">
        <v-radio label="ألوان النظام الافتراضية" value="one"/>
        <v-radio label="ألوان النظام الافتراضية" value="2"/>
        <v-radio :value="3" label="ألوان النظام الافتراضية"/>
      </v-radio-group>
  </v-container>

</template>
