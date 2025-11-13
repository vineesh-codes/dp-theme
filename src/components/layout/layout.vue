<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref, watch } from 'vue'
import AppHeader from './header.vue'
import AppSidebar from './sidebar.vue'
import ContentArea from './content.vue'

const THEME_STORAGE_KEY = 'app-theme'
const currentTheme = ref('light-theme')

const applyTheme = (theme: string) => {
  document.body.classList.remove(currentTheme.value)
  document.body.classList.add(theme)
  currentTheme.value = theme
  localStorage.setItem(THEME_STORAGE_KEY, theme)
}

const handleThemeChange = (theme: string) => {
  applyTheme(theme)
}

onMounted(() => {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY)
  if (savedTheme) {
    applyTheme(savedTheme)
  } else {
    applyTheme('light-theme')
  }
})

onBeforeUnmount(() => {
  document.body.classList.remove(currentTheme.value)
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
    <AppHeader title="Dubai Police" :current-theme="currentTheme" @update:theme="handleThemeChange" />

    <div class="main-container">
      <AppSidebar />
      <ContentArea />
    </div>
  </v-locale-provider>

</template>

<style scoped>

</style>
