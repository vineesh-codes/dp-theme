<script setup lang="ts">
import Breadcrumb from './breadcrumb.vue'
import { useNavigation } from '../../stores/navigation'

const { activeComponent } = useNavigation()
</script>

<template>
  <div class="dp-content-area">
    <Breadcrumb />
    <div class="content-section">
     
        <component :is="activeComponent" />
      
    </div>
  </div>
</template>

<style scoped>

</style>
