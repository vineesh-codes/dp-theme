<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'


const menuItems = ref([
  { title: 'Dashboard' },
  { title: 'Services' },
  { title: 'Contacts' },
])



const currentTime = ref('')

const updateTime = () => {
  const now = new Date()
  const hours = now.getHours()
  const minutes = String(now.getMinutes()).padStart(2, '0')
  const ampm = hours >= 12 ? 'PM' : 'AM'
  const formattedTime = `${(hours % 12) || 12}:${minutes} ${ampm}`
  currentTime.value = formattedTime
}

let timer: ReturnType<typeof setInterval>
onMounted(() => {
  updateTime()
  timer = setInterval(updateTime, 1000)
})
onUnmounted(() => clearInterval(timer))


</script>

<template>
  <header class="header-block flex items-center">

<div class="flex flex-row w-full">
    <div class="w-1/3 ">
     <img class="h-auto w-[139px] select-none" src="../../assets/images/dp-logo.png" alt="Dubai Police logo" />
  </div>
  <div class="w-2/3 flex flex-row-reverse gap-4">

<div class="user-info">
  <div class="user-avatar">
   <div class="pulse">3</div>
    <img class="h-10 w-10 rounded-full" src="../../assets/images/user-photo.jpg" alt="User Avatar" />
  </div>
</div>


<v-menu location="bottom start" >
    <template #activator="{ props: menuProps }">
      <button
        v-bind="menuProps"
        class="header-checkin-status px-3 py-2"
        type="button">
        <div class="checkin-status">
        <span class="font-semibold checkin-title"><div class="status-indicator active"></div>الحضور و الانصراف</span>
        <span class="text-xs text-gray-500 checkin-details">الحضور: {{ currentTime }} صباحاً</span>
        </div>

        <svg xmlns="http://www.w3.org/2000/svg" width="9" height="6" viewBox="0 0 9 6" fill="none">
<path d="M3.08618 4.9L0.411184 2.225C-0.00548244 1.80833 -0.105482 1.33333 0.111184 0.8C0.327851 0.266667 0.727851 0 1.31118 0H6.71118C7.29452 0 7.69452 0.266667 7.91118 0.8C8.12785 1.33333 8.02785 1.80833 7.61118 2.225L4.93618 4.9C4.80285 5.03333 4.65702 5.12917 4.49868 5.1875C4.34035 5.24583 4.17785 5.275 4.01118 5.275C3.84452 5.275 3.68202 5.24583 3.52368 5.1875C3.36535 5.12917 3.21952 5.03333 3.08618 4.9Z" fill="white"/>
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


<div class="header-menu flex justify-center items-center" v-ripple>
  <img class="" src="../../assets/images/header/maximize-02.svg"  />
</div>
<div class="header-menu flex justify-center items-center" v-ripple>
  <img class="" src="../../assets/images/header/help-circle.svg"  />
</div>
<div class="header-menu flex justify-center items-center" v-ripple>
  <img class="" src="../../assets/images/header/Vector.svg"  />
</div>
<div class="header-menu flex justify-center items-center" v-ripple>
  <img class="" src="../../assets/images/header/calendar.svg"  />
</div>
<div class="header-menu flex justify-center items-center" v-ripple>
  <img class="" src="../../assets/images/header/language.svg"  />
</div>


  </div>

</div>


    <div class="mx-auto max-w-7xl h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
      <div class="flex items-center gap-3 min-w-0">
       


      </div>



    </div>
  </header>
</template>

<style scoped></style>
