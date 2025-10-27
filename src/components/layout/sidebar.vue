<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'
import calendarIcon from '../../assets/images/header/calendar.svg'
import { useNavigation } from '../../stores/navigation'

type MenuItem = {
  id: string
  title: string
  icon?: MenuIcon
  route?: string
  children?: MenuChild[]
}

type MenuIcon = {
  type: 'class' | 'image'
  value: string
}

type MenuChild = {
  id: string
  title: string
  icon?: MenuIcon
  route: string
}

const isCollapsed = ref(false)
const openGroups = ref<Set<string>>(new Set())
const pageDirection = ref<'rtl' | 'ltr'>('rtl')
const userOverride = ref(false)
const breakpoint = 1920
const { activeRoute, setActiveRoute } = useNavigation()
let directionObserver: MutationObserver | null = null

const updateDirection = () => {
  if (typeof document === 'undefined') return
  const dir = document.documentElement.getAttribute('dir')
  if (dir === 'rtl' || dir === 'ltr') {
    pageDirection.value = dir
    return
  }
  if (typeof window !== 'undefined') {
    const stored = window.localStorage.getItem('pageDirection')
    if (stored === 'rtl' || stored === 'ltr') {
      pageDirection.value = stored
    }
  }
}

onMounted(() => {
  updateDirection()
  if (typeof MutationObserver !== 'undefined' && typeof document !== 'undefined') {
    directionObserver = new MutationObserver(updateDirection)
    directionObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['dir'],
    })
  }
  if (typeof window !== 'undefined') {
    window.addEventListener('storage', updateDirection)
    // Set initial collapsed state and react to resizes unless user toggles
    isCollapsed.value = window.innerWidth < breakpoint
    const onResize = () => {
      if (!userOverride.value) {
        isCollapsed.value = window.innerWidth < breakpoint
      }
    }
    // store handler on window so we can remove it later without an extra ref
    // @ts-ignore
    window.__dpSidebarResize = onResize
    window.addEventListener('resize', onResize)
  }
})

onBeforeUnmount(() => {
  directionObserver?.disconnect()
  directionObserver = null
  if (typeof window !== 'undefined') {
    window.removeEventListener('storage', updateDirection)
    // @ts-ignore
    if (window.__dpSidebarResize) {
      // @ts-ignore
      window.removeEventListener('resize', window.__dpSidebarResize)
      // @ts-ignore
      delete window.__dpSidebarResize
    }
  }
})

const tooltipLocation = computed(() => (pageDirection.value === 'rtl' ? 'left' : 'right'))

const toggleCollapse = () => {
  userOverride.value = true
  isCollapsed.value = !isCollapsed.value
}

const handleGroupClick = (item: MenuItem) => {
  const set = new Set(openGroups.value)
  if (set.has(item.id)) set.delete(item.id)
  else set.add(item.id)
  openGroups.value = set

  if (item.route) {
    setActiveRoute(item.route)
  } else if (item.children?.length) {
    const firstChild = item.children[0]
    if (firstChild) {
      setActiveRoute(firstChild.route)
    }
  }
}

const handleItemClick = (item: MenuItem) => {
  if (item.children?.length) {
    handleGroupClick(item)
    return
  }
  if (item.route) {
    setActiveRoute(item.route)
  }
}

const handleChildClick = (parent: MenuItem, child: MenuChild) => {
  const set = new Set(openGroups.value)
  set.add(parent.id)
  openGroups.value = set
  setActiveRoute(child.route)
}

const isMenuItemActive = (item: MenuItem) => {
  if (item.route && activeRoute.value === item.route) {
    return true
  }
  if (item.children?.length) {
    return item.children.some((child) => child.route === activeRoute.value)
  }
  return false
}

const isChildActive = (child: MenuChild) => activeRoute.value === child.route

const menu: MenuItem[] = [
  {
    id: 'dashboard',
    title: 'Dashboard',
    route: '/dashboard',
    icon: {
      type: 'class',
      value: 'mdi mdi-monitor-dashboard',
    },
  },
  {
    id: 'components',
    title: 'Components',
    route: '/components',
    icon: {
      type: 'class',
      value: 'mdi mdi-puzzle',
    },
    children: [
      {
        id: 'buttons',
        title: 'Buttons',
        route: '/components/buttons',
        icon: {
          type: 'class',
          value: 'mdi mdi-gesture-tap-button',
        },
      },
      {
        id: 'inputs',
        title: 'Inputs',
        route: '/components/inputs',
        icon: {
          type: 'class',
          value: 'mdi mdi-form-textbox',
        },
      },
      {
        id: 'tabs',
        title: 'Tabs',
        route: '/components/tabs',
        icon: {
          type: 'class',
          value: 'mdi mdi-tab',
        },
      },
      {
        id: 'tables',
        title: 'Tables',
        route: '/components/tables',
        icon: {
          type: 'class',
          value: 'mdi mdi-table',
        },
      },
      {
        id: 'dialogs',
        title: 'Dialogs',
        route: '/components/dialogs',
        icon: {
          type: 'class',
          value: 'mdi mdi-message-draw',
        },
      },
      {
        id: 'expansion',
        title: 'Expansion panels',
        route: '/components/expansion-panels',
        icon: {
          type: 'class',
          value: 'mdi mdi-unfold-more-horizontal',
        },
      },
      {
        id: 'breadcrumbs',
        title: 'Breadcrumbs',
        route: '/components/breadcrumbs',
        icon: {
          type: 'class',
          value: 'mdi mdi-dots-horizontal-circle',
        },
      },
      {
        id: 'checkboxes',
        title: 'Checkboxes',
        route: '/components/checkboxes',
        icon: {
          type: 'class',
          value: 'mdi mdi-checkbox-marked-outline',
        },
      },
      {
        id: 'radio-buttons',
        title: 'Radio buttons',
        route: '/components/radio-buttons',
        icon: {
          type: 'class',
          value: 'mdi mdi-radiobox-marked',
        },
      },
      {
        id: 'range-sliders',
        title: 'Range Sliders',
        route: '/components/range-sliders',
        icon: {
          type: 'class',
          value: 'mdi mdi-tune-vertical',
        },
      },
      {
        id: 'selects',
        title: 'Selects',
        route: '/components/selects',
        icon: {
          type: 'class',
          value: 'mdi mdi-form-dropdown',
        },
      },
      {
        id: 'switches',
        title: 'Switches',
        route: '/components/switches',
        icon: {
          type: 'class',
          value: 'mdi mdi-toggle-switch',
        },
      },
      {
        id: 'slider',
        title: 'Slider',
        route: '/components/slider',
        icon: {
          type: 'class',
          value: 'mdi mdi-view-carousel',
        },
      },
    ],
  },
  {
    id: 'text-typography',
    title: 'Text and typography',
    route: '/text-typography',
    icon: {
      type: 'image',
      value: calendarIcon,
    },
  },
]

const routeToGroup = new Map<string, string>()
menu.forEach((item) => {
  if (item.children?.length) {
    if (item.route) {
      routeToGroup.set(item.route, item.id)
    }
    item.children.forEach((child) => {
      routeToGroup.set(child.route, item.id)
    })
  }
})

const syncOpenGroupWithRoute = (path: string) => {
  const parentId = routeToGroup.get(path)
  openGroups.value = parentId ? new Set([parentId]) : new Set()
}

watch(
  () => activeRoute.value,
  (path) => {
    syncOpenGroupWithRoute(path)
  },
  { immediate: true }
)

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
      <Transition name="app-name">
        <div v-if="!isCollapsed" key="sidebar-logos" class="sidebar-logos">
          <h1 class="application-name">منصة التفتيش الرقمية</h1>
        </div>
      </Transition>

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
            <v-tooltip
              :text="item.title"
              :location="tooltipLocation"
              :disabled="!isCollapsed"
            >
              <template #activator="{ props: tooltipProps }">
                <button
                  v-if="item.children"
                  class="nav-link"
                  :class="{ active: isMenuItemActive(item) }"
                  v-bind="tooltipProps"
                  :title="item.title"
                  :aria-label="item.title"
                  :aria-expanded="openGroups.has(item.id)"
                  type="button"
                  @click="handleGroupClick(item)"
                >
                  <span class="icon-wrap" aria-hidden="true">
                    <img
                      v-if="item.icon?.type === 'image'"
                      :src="item.icon.value"
                      class="icon icon--image"
                      alt=""
                    />
                    <i
                      v-else-if="item.icon?.type === 'class'"
                      :class="['icon', 'icon--font', item.icon.value]"
                    ></i>
                  </span>
                  <span class="label" :title="item.title">{{ item.title }}</span>
                  <span class="caret" :class="{ open: openGroups.has(item.id) }" aria-hidden="true">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </span>
                </button>
                <button
                  v-else
                  class="nav-link"
                  :class="{ active: isMenuItemActive(item) }"
                  v-bind="tooltipProps"
                  :title="item.title"
                  :aria-label="item.title"
                  type="button"
                  @click="handleItemClick(item)"
                >
                  <span class="icon-wrap" aria-hidden="true">
                    <img
                      v-if="item.icon?.type === 'image'"
                      :src="item.icon.value"
                      class="icon icon--image"
                      alt=""
                    />
                    <i
                      v-else-if="item.icon?.type === 'class'"
                      :class="['icon', 'icon--font', item.icon.value]"
                    ></i>
                  </span>
                  <span class="label" :title="item.title">{{ item.title }}</span>
                </button>
              </template>
            </v-tooltip>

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
                  <v-tooltip
                    :text="child.title"
                    :location="tooltipLocation"
                    :disabled="!isCollapsed"
                  >
                    <template #activator="{ props: submenuTooltipProps }">
                      <button
                        type="button"
                        class="submenu-link"
                        :class="{ active: isChildActive(child) }"
                        v-bind="submenuTooltipProps"
                        :title="child.title"
                        :aria-label="child.title"
                        @click="handleChildClick(item, child)"
                      >
                        <span class="submenu-icon" aria-hidden="true">
                          <img 
                            v-if="child.icon?.type === 'image'"
                            :src="child.icon.value"
                            class="icon icon--image"
                            alt=""
                          />
                          <i
                            v-else-if="child.icon?.type === 'class'"
                            :class="['icon', 'icon--font', child.icon.value]"
                          ></i>
                          <span v-else class="dot"></span>
                        </span>
                        <span class="label" :title="child.title">{{ child.title }}</span>
                      </button>
                    </template>
                  </v-tooltip>
                </li>
              </ul>
            </Transition>
          </li>
        </ul>
      </nav>
    </div>
  </aside>
</template>
