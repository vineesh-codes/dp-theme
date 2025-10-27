<script setup lang="ts">
import PlaceholderPage from './PlaceholderPage.vue'
  import { ref } from 'vue'

  const value = ref([20, 40])
</script>

<template>
  <PlaceholderPage
    title="Slider"
    description="Carousel style slider components and behaviour."
  />

  <v-card class="mt-10 pt-10">
  
      <v-range-slider
        v-model="value"
        thumb-label="always"
      ></v-range-slider>
   
  </v-card>

</template>
