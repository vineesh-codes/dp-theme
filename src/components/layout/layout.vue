<script setup lang="ts">
import { onMounted, onBeforeUnmount } from 'vue'
import AppHeader from './header.vue'
import AppSidebar from './sidebar.vue'
import ContentArea from './content.vue'

onMounted(() => {
  document.body.classList.add('light-theme')
})

onBeforeUnmount(() => {
  document.body.classList.remove('light-theme')
})
</script>

<template>
  <AppHeader title="Dubai Police" />

  <div class="main-container">
  <AppSidebar />
  <ContentArea />
  </div>

</template>

<style scoped>

</style>
