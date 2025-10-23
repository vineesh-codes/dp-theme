<script setup lang="ts">
import { onMounted, onBeforeUnmount } from 'vue'
import DpLayout from './components/layout/layout.vue'

onMounted(() => {
  document.body.classList.add('light-theme')
})

onBeforeUnmount(() => {
  document.body.classList.remove('light-theme')
})
</script>

<template>
  <DpLayout />

  
</template>

<style scoped>

</style>
