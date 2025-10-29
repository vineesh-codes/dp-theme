<script setup lang="ts">
 import { ref } from 'vue'
import PlaceholderPage from './PlaceholderPage.vue'
 const dialog = ref(false)
</script>

<template>
  <v-card class="dp-card">
  <PlaceholderPage
    title="Dialogs"
    description="Modal dialog behaviours, layouts, and accessibility guidelines."
  />



    <v-btn @click="dialog = true" class="dp-primary-button mt-10">
      Open Dialog
    </v-btn>

    <v-dialog
      v-model="dialog"
      width="auto" class="dp-modal"
    >
      <v-card
        max-width="1000"
        min-width="1000"
         class="dp-modal-body"
      >
        <template v-slot:actions>

            <div class="modal-header">
              <div class="right-section"><h2><img class="" src="../assets/images/icons/police-hat.svg"  />تقييم كفاءة التشكيلات الإدارية</h2></div>
              <div class="left-section">
                <v-btn
            class="modal-close-btn"
            @click="dialog = false">
           <img class="" src="../assets/images/icons/x.svg"  />
          </v-btn>
           <v-btn size="small" class="dp-primary-button">
          <template #prepend>
            <v-icon icon="$success" size="18" />
          </template>
          زر بأيقونة خطية
        </v-btn>
        <v-btn size="small" class="dp-primary-button" disabled>
          <template #prepend>
            <img src="../assets/images/header/calendar.svg" class="btn-icon" alt="" />
          </template>
          زر بأيقونة خطية
        </v-btn>
              </div>
            </div>

            <div class="modal-content-div">
                <v-row class="mt-10">
    <v-col cols="4">
      <v-text-field label="Label" variant="outlined" class="dp-input"/>
    </v-col>
    <v-col cols="4">
      <v-select label="Select" :items="['California', 'Colorado', 'Florida', 'Georgia', 'Texas', 'Wyoming']"
        variant="outlined" class="dp-input"></v-select>
    </v-col>
    <v-col cols="4">
      <v-text-field type="number" label="Input Field" variant="outlined" class="dp-input" />
    </v-col>


    <v-col cols="4">
      <v-autocomplete chips label="Autocomplete" class="dp-input"
        :items="['California', 'Colorado', 'Florida', 'Georgia', 'Texas', 'Wyoming']" multiple
        variant="outlined"></v-autocomplete>
    </v-col>
  

    <v-col cols="4">
      <v-date-input label="Select a date" prepend-icon="" prepend-inner-icon="$calendar" class="dp-input"
        variant="outlined"></v-date-input>
    </v-col>

    <v-col cols="4">
      <v-file-input label="File input" variant="outlined" prepend-icon="" class="dp-input"
        prepend-inner-icon="mdi-paperclip"></v-file-input>

    </v-col>


    <v-col cols="12">
      <v-textarea label="Label" variant="outlined" class="dp-input"></v-textarea>

    </v-col>

    <v-col cols="12" class="flex gap flex-row-reverse gap-3">
      <v-btn size="small" class="dp-primary-button">
          <template #prepend>
            <img src="../assets/images/header/calendar.svg" class="btn-icon" alt="" />
          </template>
          زر بـ SVG
        </v-btn>
        <v-btn size="small" class="dp-secondary-button">
          <template #prepend>
            <img src="../assets/images/header/calendar.svg" class="btn-icon" alt="" />
          </template>
          زر بـ SVG
        </v-btn>
    </v-col>
               </v-row>
            </div>


        </template>
      </v-card>
    </v-dialog>




</v-card>
</template>
