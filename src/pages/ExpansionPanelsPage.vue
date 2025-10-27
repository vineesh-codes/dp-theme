<script setup lang="ts">
import PlaceholderPage from './PlaceholderPage.vue'
</script>

<template>
  <PlaceholderPage
    title="Expansion panels"
    description="Expandable panels for progressive disclosure of information."
  />


 <v-expansion-panels class="mt-10">
      <v-expansion-panel
        v-for="i in 3"
        :key="i"
        text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
        title="Item"
      ></v-expansion-panel>
    </v-expansion-panels>

</template>
