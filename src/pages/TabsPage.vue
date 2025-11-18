<script setup lang="ts">
import { ref } from 'vue'
import UnionIcon from '../assets/images/icons/Union.svg'

const tab = ref<string>('one')
</script>

<template>

  <v-sheet class="dp-tab dp-tab-fixed absolute top-0 left-0 right-0 w-full" style="display: none;" >
    <div class="dp-fixed-header">
    <v-tabs
      v-model="tab"
      align-tabs="center"
      stacked
      show-arrows
      prev-icon="mdi-chevron-left"
      next-icon="mdi-chevron-right"
      class="tabs--compact"
    >
       <v-tab value="one" :ripple="false"><div class="tab-icon"><v-icon icon="mdi-phone"></v-icon></div>المعتمدة</v-tab>
      <v-tab value="two" :ripple="false"><div class="tab-icon"><img :src="UnionIcon" alt="Union" /></div>معلقة</v-tab>
      <v-tab value="three" :ripple="false"><div class="tab-icon"><v-icon icon="mdi-phone"></v-icon></div>تم الحذف</v-tab>
      <v-tab value="four" :ripple="false"><div class="tab-icon"><v-icon icon="mdi-phone"></v-icon></div>تم الحذف</v-tab>
      <v-tab value="five" :ripple="false"><div class="tab-icon"><v-icon icon="mdi-phone"></v-icon></div>تم الحذف</v-tab>
      <v-tab value="six" :ripple="false"><div class="tab-icon"><v-icon icon="mdi-phone"></v-icon></div>تم الحذف</v-tab>
    
 
    </v-tabs>
    </div>

    <v-divider></v-divider>

    <v-window v-model="tab">
      <v-window-item value="one">
        <v-sheet class="pa-5">One</v-sheet>
      </v-window-item>
      <v-window-item value="two">
        <v-sheet class="pa-5">Two</v-sheet>
      </v-window-item>
      <v-window-item value="three">
        <v-sheet class="pa-5">Three</v-sheet>
      </v-window-item>
      <v-window-item value="four">
        <v-sheet class="pa-5">Four</v-sheet>
      </v-window-item>
      <v-window-item value="five">
        <v-sheet class="pa-5">Five</v-sheet>
      </v-window-item>
    
    </v-window>
  </v-sheet>



  <v-sheet class="dp-tab" >
    <div class="">
    <v-tabs v-model="tab" align-tabs="center" stacked class="">
      <v-tab value="one" :ripple="false"><div class="tab-icon"><v-icon icon="mdi-phone"></v-icon></div>المعتمدة</v-tab>
      <v-tab value="two" :ripple="false"><div class="tab-icon"><img :src="UnionIcon" alt="Union" /></div>معلقة</v-tab>
      <v-tab value="three" :ripple="false"><div class="tab-icon"><v-icon icon="mdi-phone"></v-icon></div>تم الحذف</v-tab>

    





  </v-tabs>
    </div>

    <v-divider></v-divider>

    <v-window v-model="tab">
      <v-window-item value="one">
        <v-sheet class="pa-5">One</v-sheet>
      </v-window-item>
      <v-window-item value="two">
        <v-sheet class="pa-5">Two</v-sheet>
      </v-window-item>
       <v-window-item value="three">
        <v-sheet class="pa-5">Three</v-sheet>
      </v-window-item>

    
    </v-window>
  </v-sheet>

</template>

<style scoped>
.tabs--compact :deep(.v-tab) {
  min-width: auto;
  padding-inline: 10px;
}
</style>
