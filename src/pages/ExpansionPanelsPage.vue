<script setup lang="ts">
import PlaceholderPage from './PlaceholderPage.vue'
</script>

<template>
  <PlaceholderPage
    title="Expansion panels"
    description="Expandable panels for progressive disclosure of information."
  />

  <v-expansion-panels class="dp-expansion-panel mt-10">
      <v-expansion-panel
        v-for="i in 3"
        :key="i"
      >
        <v-expansion-panel-title expand-icon="mdi-chevron-down">
        <div class="header-section"><img src="../assets/images/icons/police-hat.svg" class="btn-icon" alt="" />أعضاء فريق شرطة دبي<span class="sub-txt">4 موظفين</span></div>
        </v-expansion-panel-title>
        <v-expansion-panel-text>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</v-expansion-panel-text>
      </v-expansion-panel>
    </v-expansion-panels>


  <v-expansion-panels class="dp-expansion-panel mt-10">
      <v-expansion-panel
        v-for="i in 3"
        :key="i"
      >
        <v-expansion-panel-title expand-icon="mdi-chevron-down">
        <div class="header-section">
      <div class="flex flex-row w-full">
  <div class="w-1/4">
    <div class="dp-result-view-div">
      <label class="label-txt">إسم التشكيل الإداري</label>
      <p class="result-txt name-txt">الجهة المحلية</p>
    </div>
  </div>
  <div class="w-1/4">
    <div class="dp-result-view-div">
      <label class="label-txt">إسم التشكيل الإداري</label>
      <p class="result-txt">الجهة المحلية</p>
    </div>
  </div>
  <div class="w-1/4">
    <div class="dp-result-view-div">
      <label class="label-txt">إسم التشكيل الإداري</label>
      <p class="result-txt">11-03-2025</p>
    </div>
  </div>
  <div class="w-1/4">
    <div class="dp-result-view-div">
      <label class="label-txt">إسم التشكيل الإداري</label>
      <p class="result-txt">11-03-2025</p>
    </div>
  </div>
  <div class="w-1/4">
    <div class="dp-result-view-div">
      <label class="label-txt">إسم التشكيل الإداري</label>
      <p class="result-txt">2</p>
    </div>
  </div>
  <div class="w-1/4">
      <v-btn size="small" class="dp-secondary-button">
          <template #prepend>
            <v-icon icon="$success" size="18" />
          </template>
          زر بأيقونة خطية
        </v-btn>
  </div>
</div>
        </div>
        </v-expansion-panel-title>
        <v-expansion-panel-text>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</v-expansion-panel-text>
      </v-expansion-panel>
    </v-expansion-panels>


</template>

<style scoped>
/* Round all Vuetify expansion panels on this page */
.dp-expansion-panel :deep(.v-expansion-panel) {
  border-radius: 22px !important;
  overflow: hidden;
}
</style>
