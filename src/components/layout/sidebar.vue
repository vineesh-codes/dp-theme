 <script setup lang="ts">
import { ref } from 'vue'

type MenuItem = {
  id: string
  title: string
  icon?: string
  children?: Array<{ id: string; title: string }>
}

const isCollapsed = ref(false)
const openGroups = ref<Set<string>>(new Set())

const toggleCollapse = () => {
  isCollapsed.value = !isCollapsed.value
}

const toggleGroup = (id: string) => {
  const set = new Set(openGroups.value)
  if (set.has(id)) set.delete(id)
  else set.add(id)
  openGroups.value = set
}

const menu: MenuItem[] = [
  {
    id: 'dashboard',
    title: 'Dashboard',
    icon: '../../assets/images/header/maximize-02.svg',
  },
  {
    id: 'services',
    title: 'Services',
    icon: '../../assets/images/header/help-circle.svg',
    children: [
      { id: 'services-overview', title: 'Overview' },
      { id: 'services-reports', title: 'Reports' },
    ],
  },
  {
    id: 'communication',
    title: 'Communication',
    icon: '../../assets/images/header/language.svg',
    children: [
      { id: 'communication-inbox', title: 'Inbox' },
      { id: 'communication-outbox', title: 'Outbox' },
      { id: 'communication-settings', title: 'Settings' },
    ],
  },
  {
    id: 'calendar',
    title: 'Calendar',
    icon: '../../assets/images/header/calendar.svg',
  },
  {
    id: 'contacts',
    title: 'Contacts',
    icon: '../../assets/images/header/Vector.svg',
  },
]

// Submenu open/close animation hooks (auto-height)
const onBeforeEnter = (el: Element) => {
  const e = el as HTMLElement
  e.style.height = '0px'
  e.style.opacity = '0'
}
const onEnter = (el: Element, done: () => void) => {
  const e = el as HTMLElement
  const h = e.scrollHeight
  e.style.transition = 'height 240ms ease, opacity 200ms ease'
  // force reflow
  void e.offsetHeight
  e.style.height = h + 'px'
  e.style.opacity = '1'
  const onEnd = (ev: TransitionEvent) => {
    if (ev.propertyName === 'height') {
      e.removeEventListener('transitionend', onEnd)
      done()
    }
  }
  e.addEventListener('transitionend', onEnd)
}
const onAfterEnter = (el: Element) => {
  const e = el as HTMLElement
  e.style.transition = ''
  e.style.height = 'auto'
}
const onBeforeLeave = (el: Element) => {
  const e = el as HTMLElement
  e.style.height = e.scrollHeight + 'px'
  e.style.opacity = '1'
  // force reflow
  void e.offsetHeight
}
const onLeave = (el: Element, done: () => void) => {
  const e = el as HTMLElement
  e.style.transition = 'height 240ms ease, opacity 180ms ease'
  e.style.height = '0px'
  e.style.opacity = '0'
  const onEnd = (ev: TransitionEvent) => {
    if (ev.propertyName === 'height') {
      e.removeEventListener('transitionend', onEnd)
      done()
    }
  }
  e.addEventListener('transitionend', onEnd)
}
const onAfterLeave = (el: Element) => {
  const e = el as HTMLElement
  e.style.transition = ''
}

</script>

<template>
  <aside class="sidebar" :class="{ collapsed: isCollapsed }" aria-label="Application sidebar">
    <div class="sidebar-inner">
      <!-- Logos Row -->
       <div class="sidebar-header ">
      <div class="sidebar-logos">
      <h1 class="application-name">Theme Application</h1>
      </div>

      <!-- Toggle button -->
      <button class="toggle-btn" type="button" @click="toggleCollapse">
      

<svg v-if="!isCollapsed" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none">
<path d="M1 6.83333H12.6667M12.6667 6.83333L6.83333 1M12.6667 6.83333L6.83333 12.6667" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

<svg v-else xmlns="http://www.w3.org/2000/svg" width="20" height="14" viewBox="0 0 20 14" fill="none">
<path d="M1 7H19M1 1H19M7 13H19" stroke="#008755" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg> 



      </button>
      </div>

      <!-- Navigation -->
      <nav class="nav" role="navigation">
        <ul class="nav-list">
          <li v-for="item in menu" :key="item.id" class="nav-item" :class="{ group: item.children }">
            <button
              class="nav-link"
              :aria-expanded="item.children ? openGroups.has(item.id) : undefined"
              @click="item.children ? toggleGroup(item.id) : undefined"
            >
              <span class="icon-wrap" aria-hidden="true">
                <img v-if="item.icon" :src="item.icon" class="icon" alt="" />
              </span>
              <span class="label" :title="item.title">{{ item.title }}</span>
              <span v-if="item.children" class="caret" :class="{ open: openGroups.has(item.id) }" aria-hidden="true">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </span>
            </button>

            <!-- Hover flyout label when collapsed -->
            <span class="hover-flyout">{{ item.title }}</span>

            <!-- Level 2 submenu with animated open/close -->
            <Transition
              @before-enter="onBeforeEnter"
              @enter="onEnter"
              @after-enter="onAfterEnter"
              @before-leave="onBeforeLeave"
              @leave="onLeave"
              @after-leave="onAfterLeave"
            >
              <ul v-if="item.children && openGroups.has(item.id)" class="submenu">
                <li v-for="child in item.children" :key="child.id" class="submenu-item">
                  <a href="#" class="submenu-link">
                    <span class="dot" aria-hidden="true"></span>
                    <span class="label" :title="child.title">{{ child.title }}</span>
                  </a>
                </li>
              </ul>
            </Transition>
          </li>
        </ul>
      </nav>
    </div>
  </aside>
</template>

<style scoped>

</style>
