<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed, watch } from 'vue'
import { useFontSize } from '../../plugins/fontSize'
import iconEn from '../../assets/images/header/en.svg'
import iconAr from '../../assets/images/header/ar.png'


const DIRECTION_STORAGE_KEY = 'pageDirection'

type HTMLElementWithVendorFullscreen = HTMLElement & {
  webkitRequestFullscreen?: () => Promise<void>
  mozRequestFullScreen?: () => Promise<void>
  msRequestFullscreen?: () => Promise<void>
}

type DocumentWithVendorFullscreen = Document & {
  webkitExitFullscreen?: () => Promise<void>
  mozCancelFullScreen?: () => Promise<void>
  msExitFullscreen?: () => Promise<void>
  webkitFullscreenElement?: Element | null
  mozFullScreenElement?: Element | null
  msFullscreenElement?: Element | null
}

const props = defineProps({
  currentTheme: {
    type: String,
    default: 'light-theme',
  },
})

const emit = defineEmits(['update:theme'])

const selectedTheme = ref(props.currentTheme)

const menuItems = ref([
  { title: 'Dashboard' },
  { title: 'Services' },
  { title: 'Contacts' },
])



const currentTime = ref('')
const pageDirection = ref<'rtl' | 'ltr'>('rtl')

const updateTime = () => {
  const now = new Date()
  const hours = now.getHours()
  const minutes = String(now.getMinutes()).padStart(2, '0')
  const ampm = hours >= 12 ? 'PM' : 'AM'
  const formattedTime = `${(hours % 12) || 12}:${minutes} ${ampm}`
  currentTime.value = formattedTime
}

const applyDirection = (dir: 'rtl' | 'ltr') => {
  if (typeof document === 'undefined') {
    return
  }

  const body = document.body
  const root = document.documentElement

  body.setAttribute('dir', dir)
  root.setAttribute('dir', dir)
  body.style.direction = dir
  root.style.direction = dir

  if (typeof window !== 'undefined') {
    window.localStorage.setItem(DIRECTION_STORAGE_KEY, dir)
    try {
      // Notify app parts that care about direction changes
      const evt = new CustomEvent('direction-changed', { detail: dir })
      window.dispatchEvent(evt)
    } catch (e) {
      // no-op
    }
  }
}

const restoreDirectionFromStorage = () => {
  if (typeof window === 'undefined') {
    return
  }

  const saved = window.localStorage.getItem(DIRECTION_STORAGE_KEY)
  if (saved === 'rtl' || saved === 'ltr') {
    pageDirection.value = saved
  }
}

const togglePageDirection = () => {
  pageDirection.value = pageDirection.value === 'rtl' ? 'ltr' : 'rtl'
  applyDirection(pageDirection.value)
}

const languageIcon = computed(() => (pageDirection.value === 'rtl' ? iconEn : iconAr))

// Global font size controls
const fontSize = useFontSize()

let timer: ReturnType<typeof setInterval>
const getFullscreenElement = () => {
  if (typeof document === 'undefined') return null
  const doc = document as DocumentWithVendorFullscreen
  return (
    doc.fullscreenElement ||
    doc.webkitFullscreenElement ||
    doc.mozFullScreenElement ||
    doc.msFullscreenElement ||
    null
  )
}

const isFullscreen = ref(false)

const updateFullscreenState = () => {
  isFullscreen.value = Boolean(getFullscreenElement())
}

const toggleFullscreen = async () => {
  if (typeof document === 'undefined') {
    return
  }

  const doc = document as DocumentWithVendorFullscreen
  const root = document.documentElement as HTMLElementWithVendorFullscreen

  try {
    if (!getFullscreenElement()) {
      if (root.requestFullscreen) {
        await root.requestFullscreen() 
      } else if (root.webkitRequestFullscreen) {
        await root.webkitRequestFullscreen()
      } else if (root.mozRequestFullScreen) {
        await root.mozRequestFullScreen()
      } else if (root.msRequestFullscreen) {
        await root.msRequestFullscreen()
      }
    } else if (doc.exitFullscreen) {
      await doc.exitFullscreen()
    } else if (doc.webkitExitFullscreen) {
      await doc.webkitExitFullscreen()
    } else if (doc.mozCancelFullScreen) {
      await doc.mozCancelFullScreen()
    } else if (doc.msExitFullscreen) {
      await doc.msExitFullscreen()
    }
  } catch (err) {
    console.error('Fullscreen toggle failed', err)
  }
}

// Inline expandable areas (multiple) with mutual exclusivity
const isHeaderExpandOpen = ref(false) // calendar
const isHelpExpandOpen = ref(false)
const isNotificationsExpandOpen = ref(false)
const isCheckinExpandOpen = ref(false)
const isFontExpandOpen = ref(false)

// Refs to expand wraps for click-outside detection
const helpWrap = ref<HTMLElement | null>(null)
const notificationsWrap = ref<HTMLElement | null>(null)
const calendarWrap = ref<HTMLElement | null>(null)
const checkinWrap = ref<HTMLElement | null>(null)
const fontWrap = ref<HTMLElement | null>(null)

const closeHeaderExpand = () => { isHeaderExpandOpen.value = false }
const closeHelpExpand = () => { isHelpExpandOpen.value = false }
const closeNotificationsExpand = () => { isNotificationsExpandOpen.value = false }
const closeCheckinExpand = () => { isCheckinExpandOpen.value = false }
const closeAllExpands = () => {
  isHeaderExpandOpen.value = false
  isHelpExpandOpen.value = false
  // It seems there was a typo in the original code.
  // The notification expand was closing the help expand.
  isNotificationsExpandOpen.value = false
  isCheckinExpandOpen.value = false
  isFontExpandOpen.value = false
}

const toggleHeaderExpand = () => {
  const willOpen = !isHeaderExpandOpen.value
  closeAllExpands()
  isHeaderExpandOpen.value = willOpen
}
const toggleHelpExpand = () => {
  const willOpen = !isHelpExpandOpen.value
  closeAllExpands()
  isHelpExpandOpen.value = willOpen
}
const toggleNotificationsExpand = () => {
  const willOpen = !isNotificationsExpandOpen.value
  closeAllExpands()
  isNotificationsExpandOpen.value = willOpen
}
const toggleFontExpand = () => {
  const willOpen = !isFontExpandOpen.value
  closeAllExpands()
  isFontExpandOpen.value = willOpen
}
const closeFontExpand = () => { isFontExpandOpen.value = false }
const toggleCheckinExpand = () => {
  const willOpen = !isCheckinExpandOpen.value
  closeAllExpands()
  isCheckinExpandOpen.value = willOpen
}

watch(selectedTheme, (newTheme) => {
  emit('update:theme', newTheme)
})

watch(() => props.currentTheme, (newTheme) => {
  selectedTheme.value = newTheme
})

onMounted(() => {
  restoreDirectionFromStorage()
  applyDirection(pageDirection.value)
  updateTime()
  timer = setInterval(updateTime, 1000)
  updateFullscreenState()
  document.addEventListener('fullscreenchange', updateFullscreenState)
  document.addEventListener('webkitfullscreenchange' as any, updateFullscreenState as EventListener)
  document.addEventListener('mozfullscreenchange' as any, updateFullscreenState as EventListener)
  document.addEventListener('MSFullscreenChange' as any, updateFullscreenState as EventListener)

  // Close expands on outside click
  const onDocClick = (e: MouseEvent) => {
    const target = e.target as Node | null
    const wraps = [helpWrap.value, notificationsWrap.value, calendarWrap.value, checkinWrap.value, fontWrap.value].filter(Boolean) as HTMLElement[]
    const clickedInside = !!target && wraps.some(w => w.contains(target))
    if (!clickedInside) {
      closeAllExpands()
    }
  }
  // Store handler on window to remove later (script setup scope)
  ;(window as any).__headerOnDocClick = onDocClick
  document.addEventListener('click', onDocClick)
})
onUnmounted(() => {
  clearInterval(timer)
  document.removeEventListener('fullscreenchange', updateFullscreenState)
  document.removeEventListener('webkitfullscreenchange' as any, updateFullscreenState as EventListener)
  document.removeEventListener('mozfullscreenchange' as any, updateFullscreenState as EventListener)
  document.removeEventListener('MSFullscreenChange' as any, updateFullscreenState as EventListener)

  const onDocClick = (window as any).__headerOnDocClick as (e: MouseEvent) => void
  if (onDocClick) {
    document.removeEventListener('click', onDocClick)
    delete (window as any).__headerOnDocClick
  }
})


</script>

<template>
  <div class="header-main-div">
  <header class="header-block flex items-center">

<div class="flex flex-row w-full">
    <div class="w-1/3 ">
     <img class="h-auto w-[139px] select-none dp-logo" src="../../assets/images/dp-logo.png" alt="Dubai Police logo" />
  </div>
  <div class="w-2/3 flex flex-row-reverse gap-4">

<div class="user-info">
  <div class="user-avatar">
   <div class="pulse">3</div>
    <img class="h-10 w-10 rounded-full image-color" src="../../assets/images/user-photo.jpg" alt="User Avatar" />
  </div>
</div>


<v-menu v-if="false" location="bottom start" >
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

  <div class="header-expand-wrap" :class="{ active: isCheckinExpandOpen }" ref="checkinWrap">
    <button
      class="header-checkin-status px-3 py-2"
      type="button"
      @click="toggleCheckinExpand"
    >
      <div class="checkin-status">
        <span class="font-semibold checkin-title">
          <div class="status-indicator active"></div>
          Check-in Status
        </span>
        <span class="text-xs text-gray-500 checkin-details">Last check-in: {{ currentTime }}</span>
      </div>

      <svg xmlns="http://www.w3.org/2000/svg" width="9" height="6" viewBox="0 0 9 6" fill="none">
        <path d="M3.08618 4.9L0.411184 2.225C-0.00548244 1.80833 -0.105482 1.33333 0.111184 0.8C0.327851 0.266667 0.727851 0 1.31118 0H6.71118C7.29452 0 7.69452 0.266667 7.91118 0.8C8.12785 1.33333 8.02785 1.80833 7.61118 2.225L4.93618 4.9C4.80285 5.03333 4.65702 5.12917 4.49868 5.1875C4.34035 5.24583 4.17785 5.275 4.01118 5.275C3.84452 5.275 3.68202 5.24583 3.52368 5.1875C3.36535 5.12917 3.21952 5.03333 3.08618 4.9Z" fill="white"/>
      </svg>
    </button>

    <div class="header-inline-expand" :class="{ open: isCheckinExpandOpen }">
      <div class="expand-inner">
        <div class="expand-header">
          <div class="expand-title">Check-in Status</div>
          <v-btn class="expand-close" size="small" variant="text" density="comfortable" icon @click="closeCheckinExpand">
            <v-icon size="18">mdi-close</v-icon>
          </v-btn>
        </div>
        <div class="expand-content text-sm">Details and quick actions related to your check-in can go here.</div>
      </div>
    </div>
  </div>


<div
  class="header-menu flex justify-center items-center"
  id="full-screen"
  v-ripple
  :class="{ active: isFullscreen }"
  @click="toggleFullscreen"
>
  <img class="" src="../../assets/images/header/maximize-02.svg"  />
</div>
<div class="header-expand-wrap" :class="{ active: isHelpExpandOpen }" ref="helpWrap">
  <div class="header-menu flex justify-center items-center" v-ripple @click="toggleHelpExpand">
    <img class="" src="../../assets/images/header/help-circle.svg"  />
  </div>
  <div class="header-inline-expand" :class="{ open: isHelpExpandOpen }">
    <div class="expand-inner">
      <div class="expand-header">
        <div class="expand-title">Help</div>
        <v-btn class="expand-close" size="small" variant="text" density="comfortable" icon @click="closeHelpExpand">
          <v-icon size="18">mdi-close</v-icon>
        </v-btn>
      </div>
      <div class="expand-content text-sm">FAQs, support links, and tips.</div>
    </div>
  </div>
</div>
<div class="header-expand-wrap" :class="{ active: isNotificationsExpandOpen }" ref="notificationsWrap">
  <div class="header-menu flex justify-center items-center" v-ripple @click="toggleNotificationsExpand">
    <img class="" src="../../assets/images/header/Vector.svg"  />
  </div>
  <div class="header-inline-expand" :class="{ open: isNotificationsExpandOpen }">
    <div class="expand-inner">
      <div class="expand-header">
        <div class="expand-title">Accessibility</div>
        <v-btn class="expand-close" size="small" variant="text" density="comfortable" icon @click="closeNotificationsExpand">
          <v-icon size="18">mdi-close</v-icon>
        </v-btn>
      </div>
      <div class="expand-content text-sm">
         <div class="flex items-center gap-2">
          <v-btn class="font-size-btn" size="small" variant="tonal" @click="fontSize.decrease()">A-</v-btn>
          <v-btn class="font-size-btn" size="small" variant="tonal" @click="fontSize.reset()">A</v-btn>
          <v-btn class="font-size-btn" size="small" variant="tonal" @click="fontSize.increase()">A+</v-btn>
      </div>
      <v-radio-group v-model="selectedTheme" class="dp-radio-group mt-10 theme-switcher">
        <v-radio label="ألوان النظام الافتراضية" value="light-theme" ></v-radio>
        <v-radio label="عمى الألوان" value="dark-theme" ></v-radio>
        <v-radio label="ضعف البصر باللون الأخضر" value="green-vision" ></v-radio>
       <!-- <v-radio label="ضعف البصر في اللون" value="impaired-color" ></v-radio>-->
        <v-radio label="عكس الألوان" value="invert-colors-theme" ></v-radio>
      </v-radio-group>

       
      </div>
    </div>
  </div>
</div>

<div class="header-expand-wrap" :class="{ active: isHeaderExpandOpen }" ref="calendarWrap">
  <div class="header-menu flex justify-center items-center" v-ripple @click="toggleHeaderExpand">
    <img class="" src="../../assets/images/header/calendar.svg"  />
  </div>
  <div class="header-inline-expand" :class="{ open: isHeaderExpandOpen }">
    <div class="expand-inner">
      <div class="expand-header">
        <div class="expand-title">Schedule</div>
        <v-btn class="expand-close" size="small" variant="text" density="comfortable" icon @click="closeHeaderExpand">
          <v-icon size="18">mdi-close</v-icon>
        </v-btn>
      </div>
      <div class="expand-content text-sm">
        <v-date-picker show-adjacent-months></v-date-picker>
      </div>
    </div>
  </div>
</div>
<div class="header-menu flex justify-center items-center" v-ripple id="launguage-switcher" @click="togglePageDirection">
  <img class="" :src="languageIcon" alt="Language switcher"  />
</div>


  </div>

</div>


   
  </header>

  
  </div>
</template>

<style scoped></style>
