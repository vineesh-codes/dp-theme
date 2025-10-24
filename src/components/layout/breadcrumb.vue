<script setup lang="ts">
type BreadcrumbItem = {
  title: string
  disabled: boolean
  href: string
}

import homeIcon from '../../assets/images/home.svg'

const items: BreadcrumbItem[] = [
  {
    title: 'الصفحة الرئيسية',
    disabled: false,
    href: 'breadcrumbs_dashboard',
  },
  {
    title: 'Link 1',
    disabled: false,
    href: 'breadcrumbs_link_1',
  },
  {
    title: 'Link 2',
    disabled: false,
    href: 'breadcrumbs_link_2',
  },
]

</script>

<template>

    <div class="dp-breadcrumb">
    <v-breadcrumbs :items="items">
      <template #divider>
        <v-icon icon="mdi-chevron-left"></v-icon>
      </template>
      <template #title="{ item, index }">
        <span class="breadcrumb-title">
          <img
            v-if="index === 0"
            :src="homeIcon"
            alt=""
            class="breadcrumb-home-icon"
          />
          <span>{{ item.title }}</span>
        </span>
      </template>
    </v-breadcrumbs>
    </div>

</template>

<style scoped>


</style>
