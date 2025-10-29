<script setup lang="ts">
import PlaceholderPage from './PlaceholderPage.vue'
</script>

<template>
  <PlaceholderPage
    title="Expansion panels"
    description="Expandable panels for progressive disclosure of information."
  />

  <v-expansion-panels class="dp-expansion-panel mt-10">
      <v-expansion-panel
        v-for="i in 3"
        :key="i"
      >
        <v-expansion-panel-title expand-icon="mdi-menu-down">
          Item
        </v-expansion-panel-title>
        <v-expansion-panel-text>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</v-expansion-panel-text>
      </v-expansion-panel>
    </v-expansion-panels>




</template>

<style scoped>
/* Round all Vuetify expansion panels on this page */
.dp-expansion-panel :deep(.v-expansion-panel) {
  border-radius: 22px !important;
  overflow: hidden;
}
</style>
