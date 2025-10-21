<script setup lang="ts">
import { onMounted, onBeforeUnmount } from 'vue'
import HelloWorld from './components/HelloWorld.vue'

onMounted(() => {
  document.body.classList.add('light-theme')
})

onBeforeUnmount(() => {
  document.body.classList.remove('light-theme')
})
</script>

<template>
 
  <HelloWorld msg="Vite + Vue" />
</template>

<style scoped>

</style>
