<script setup lang="ts">
import PlaceholderPage from './PlaceholderPage.vue'
  const items = [
    {
      name: 'African Elephant',
      species: 'Loxodonta africana',
      diet: 'Herbivore',
      habitat: 'Savanna, Forests',
    },
    {
      name: 'Bald Eagle',
      species: 'Haliaeetus leucocephalus',
      diet: 'Carnivore',
      habitat: 'Forests, Mountains, Near Water',
    },
    {
      name: 'Cheetah',
      species: 'Acinonyx jubatus',
      diet: 'Carnivore',
      habitat: 'Grasslands, Savannas',
    },
    {
      name: 'Dolphin',
      species: 'Delphinidae',
      diet: 'Carnivore',
      habitat: 'Oceans, Rivers',
    },
    {
      name: 'Emperor Penguin',
      species: 'Aptenodytes forsteri',
      diet: 'Carnivore',
      habitat: 'Antarctic Coastlines',
    },  
  ]

</script>

<template>
  <PlaceholderPage
    title="Tables"
    description="Data tables with sorting, filtering, and pagination concepts."
  />

<v-data-table :items="items" class="mt-10"></v-data-table>

</template>
