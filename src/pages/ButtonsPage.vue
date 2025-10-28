<script setup lang="ts">
import PlaceholderPage from './PlaceholderPage.vue'
</script>

<template>
  <v-card class="dp-card">
  <PlaceholderPage
    title="Buttons"
    description="Showcase of button variations, states, and recommended usage."
  />


    <v-row  class="mt-10">
 
 
      <!-- Icon examples: font, SVG, PNG -->
      <v-col cols="auto">
        <!-- Font icon via prepend slot (Vuetify icon alias) -->
        <v-btn size="small" class="dp-primary-button">
          <template #prepend>
            <v-icon icon="$success" size="18" />
          </template>
          زر بأيقونة خطية
        </v-btn>
      </v-col>

      <v-col cols="auto">
        <!-- SVG image as icon -->
        <v-btn size="small" class="dp-primary-button">
          <template #prepend>
            <img src="../assets/images/header/calendar.svg" class="btn-icon" alt="" />
          </template>
          زر بـ SVG
        </v-btn>
      </v-col>

      <v-col cols="auto">
        <!-- PNG image as icon -->
        <v-btn size="small" class="dp-primary-button">
          <template #prepend>
            <img src="../assets/images/icons/send-01.svg" class="btn-icon" alt="" />
          </template>
          زر بـ PNG
        </v-btn>
      </v-col>
    </v-row>
    
    <v-row  class="mt-10">
 
 
      <!-- Icon examples: font, SVG, PNG -->
      <v-col cols="auto">
        <!-- Font icon via prepend slot (Vuetify icon alias) -->
        <v-btn size="small" class="dp-secondary-button">
          <template #prepend>
            <v-icon icon="$success" size="18" />
          </template>
          زر بأيقونة خطية
        </v-btn>
      </v-col>

      <v-col cols="auto">
        <!-- SVG image as icon -->
        <v-btn size="small" class="dp-secondary-button">
          <template #prepend>
            <img src="../assets/images/header/calendar.svg" class="btn-icon" alt="" />
          </template>
          زر بـ SVG
        </v-btn>
      </v-col>

      <v-col cols="auto">
        <!-- PNG image as icon -->
        <v-btn size="small" class="dp-secondary-button">
          <template #prepend>
            <img src="../assets/images/icons/send-01.svg" class="btn-icon" alt="" />
          </template>
          زر بـ PNG
        </v-btn>
      </v-col>
    </v-row>
        
    <v-row  class="mt-10">
 
 
      <!-- Icon examples: font, SVG, PNG -->
      <v-col cols="auto">
        <!-- Font icon via prepend slot (Vuetify icon alias) -->
        <v-btn size="small" class="dp-gray-button">
          <template #prepend>
            <v-icon icon="$success" size="18" />
          </template>
          زر بأيقونة خطية
        </v-btn>
      </v-col>

      <v-col cols="auto">
        <!-- SVG image as icon -->
        <v-btn size="small" class="dp-gray-button">
          <template #prepend>
            <img src="../assets/images/header/calendar.svg" class="btn-icon" alt="" />
          </template>
          زر بـ SVG
        </v-btn>
      </v-col>

      <v-col cols="auto">
        <!-- PNG image as icon -->
        <v-btn size="small" class="dp-gray-button">
          <template #prepend>
            <img src="../assets/images/icons/send-01.svg" class="btn-icon" alt="" />
          </template>
          زر بـ PNG
        </v-btn>
      </v-col>
    </v-row>

</v-card>

</template>

<style scoped>

</style>
