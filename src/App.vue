<script setup lang="ts">
import { onMounted, onBeforeUnmount } from 'vue'
import HelloWorld from './components/HelloWorld.vue'
import { AppHeader } from './components/layout'

onMounted(() => {
  document.body.classList.add('light-theme')
})

onBeforeUnmount(() => {
  document.body.classList.remove('light-theme')
})
</script>

<template>
  <AppHeader title="Dubai Police" />
  <main class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
    <HelloWorld msg="Vite + Vue" />
  </main>
  
</template>

<style scoped>

</style>
