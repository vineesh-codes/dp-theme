<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{
  title?: string
}>()

const menuItems = ref([
  { title: 'Dashboard' },
  { title: 'Services' },
  { title: 'Contacts' },
])
</script>

<template>
  <header role="banner" class="w-full sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-gray-200">
    <div class="mx-auto max-w-7xl h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
      <div class="flex items-center gap-3 min-w-0">
        <img
          class="h-10 w-auto select-none"
          src="../../assets/images/dp-logo.png"
          alt="Dubai Police logo"
        />
        <!-- Vuetify Menu placed right after the logo -->
        <v-menu location="bottom-start">
          <template #activator="{ props: menuProps }">
            <button
              v-bind="menuProps"
              class="inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              type="button"
            >
              Menu
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="size-4">
                <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 10.939l3.71-3.71a.75.75 0 1 1 1.06 1.062l-4.24 4.24a.75.75 0 0 1-1.06 0L5.25 8.29a.75.75 0 0 1-.02-1.06Z" clip-rule="evenodd" />
              </svg>
            </button>
          </template>
          <v-list density="compact">
            <v-list-item
              v-for="item in menuItems"
              :key="item.title"
              :title="item.title"
            />
          </v-list>
        </v-menu>
        <h1 class="text-base sm:text-lg font-semibold text-gray-800 truncate" :title="props.title || 'Dubai Police'">
          {{ props.title || 'Dubai Police' }}
        </h1>
      </div>

      <nav class="hidden md:flex items-center gap-6" aria-label="Primary">
        <a href="#" class="text-sm text-gray-600 hover:text-gray-900">Home</a>
        <a href="#" class="text-sm text-gray-600 hover:text-gray-900">About</a>
        <a href="#" class="text-sm text-gray-600 hover:text-gray-900">Contact</a>
      </nav>

      <div class="flex items-center gap-3">
        <slot name="actions" />
        <button type="button" class="md:hidden inline-flex items-center justify-center rounded-md p-2 text-gray-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-emerald-600" aria-label="Open menu">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
            <path fill-rule="evenodd" d="M3.75 6.75a.75.75 0 0 1 .75-.75h15a.75.75 0 0 1 0 1.5H4.5a.75.75 0 0 1-.75-.75Zm0 5.25a.75.75 0 0 1 .75-.75h15a.75.75 0 0 1 0 1.5H4.5a.75.75 0 0 1-.75-.75Zm.75 4.5a.75.75 0 0 0 0 1.5h15a.75.75 0 0 0 0-1.5H4.5Z" clip-rule="evenodd" />
          </svg>
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
</style>
