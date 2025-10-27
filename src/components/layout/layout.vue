<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
import AppHeader from './header.vue'
import AppSidebar from './sidebar.vue'
import ContentArea from './content.vue'

onMounted(() => {
  document.body.classList.add('light-theme')
})

onBeforeUnmount(() => {
  document.body.classList.remove('light-theme')
})

// Global RTL/LTR handling so all pages/components follow
const isRtl = ref(false)

const syncDir = () => {
  if (typeof document === 'undefined') return
  const dir = document.documentElement.getAttribute('dir') || 'ltr'
  isRtl.value = dir === 'rtl'
}

const onDirectionChanged = (e: Event) => {
  const dir = (e as CustomEvent<'rtl' | 'ltr'>).detail
  if (dir === 'rtl' || dir === 'ltr') {
    isRtl.value = dir === 'rtl'
  }
}

onMounted(() => {
  syncDir()
  if (typeof window !== 'undefined') {
    window.addEventListener('direction-changed', onDirectionChanged as EventListener)
  }
})

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('direction-changed', onDirectionChanged as EventListener)
  }
})
</script>

<template>
  <v-locale-provider :rtl="isRtl">
    <AppHeader title="Dubai Police" />

    <div class="main-container">
      <AppSidebar />
      <ContentArea />
    </div>
  </v-locale-provider>

</template>

<style scoped>

</style>
