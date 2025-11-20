import { computed, ref, type Component } from 'vue'
import DashboardPage from '../pages/DashboardPage.vue'
import ComponentsPage from '../pages/ComponentsPage.vue'
import ButtonsPage from '../pages/ButtonsPage.vue'
import InputsPage from '../pages/InputsPage.vue'
import TabsPage from '../pages/TabsPage.vue'
import TablesPage from '../pages/TablesPage.vue'
import DialogsPage from '../pages/DialogsPage.vue'
import ExpansionPanelsPage from '../pages/ExpansionPanelsPage.vue'
import BreadcrumbsPage from '../pages/BreadcrumbsPage.vue'
import CheckboxesPage from '../pages/CheckboxesPage.vue'
import RadioButtonsPage from '../pages/RadioButtonsPage.vue'
import RangeSlidersPage from '../pages/RangeSlidersPage.vue'
import SelectsPage from '../pages/SelectsPage.vue'
import SwitchesPage from '../pages/SwitchesPage.vue'
import SliderPage from '../pages/SliderPage.vue'
import TextTypographyPage from '../pages/TextTypographyPage.vue'
import CalendarPage from '../pages/CalendarPage.vue'

type PageInfo = {
  id: string
  title: string
  description: string
  component: Component
}

const pages: Record<string, PageInfo> = {
  '/dashboard': {
    id: '/dashboard',
    title: 'Dashboard',
    description: 'Overview of key metrics and quick entry points for the application.',
    component: DashboardPage,
  },
  '/components': {
    id: '/components',
    title: 'Components',
    description: 'Landing page for component demos and usage guidelines.',
    component: ComponentsPage,
  },
  '/components/buttons': {
    id: '/components/buttons',
    title: 'Buttons',
    description: 'Showcase of button variations, states, and recommended usage.',
    component: ButtonsPage,
  },
  '/components/inputs': {
    id: '/components/inputs',
    title: 'Inputs',
    description: 'Form input patterns including validation states and formatting.',
    component: InputsPage,
  },
  '/components/tabs': {
    id: '/components/tabs',
    title: 'Tabs',
    description: 'Examples of tabbed navigation and best practices.',
    component: TabsPage,
  },
  '/components/tables': {
    id: '/components/tables',
    title: 'Tables',
    description: 'Data tables with sorting, filtering, and pagination concepts.',
    component: TablesPage,
  },
  '/components/dialogs': {
    id: '/components/dialogs',
    title: 'Dialogs',
    description: 'Modal dialog behaviours, layouts, and accessibility guidelines.',
    component: DialogsPage,
  },
  '/components/expansion-panels': {
    id: '/components/expansion-panels',
    title: 'Expansion panels',
    description: 'Expandable panels for progressive disclosure of information.',
    component: ExpansionPanelsPage,
  },
  '/components/breadcrumbs': {
    id: '/components/breadcrumbs',
    title: 'Breadcrumbs',
    description: 'Breadcrumb navigation patterns for hierarchical contexts.',
    component: BreadcrumbsPage,
  },
  '/components/checkboxes': {
    id: '/components/checkboxes',
    title: 'Checkboxes',
    description: 'Single and grouped checkbox interactions and styling.',
    component: CheckboxesPage,
  },
  '/components/radio-buttons': {
    id: '/components/radio-buttons',
    title: 'Radio buttons',
    description: 'Radio button usage, alignment, and accessibility considerations.',
    component: RadioButtonsPage,
  },
  '/components/range-sliders': {
    id: '/components/range-sliders',
    title: 'Range Sliders',
    description: 'Slider controls for selecting numeric ranges and single values.',
    component: RangeSlidersPage,
  },
  '/components/selects': {
    id: '/components/selects',
    title: 'Selects',
    description: 'Dropdown and autocomplete select components.',
    component: SelectsPage,
  },
  '/components/switches': {
    id: '/components/switches',
    title: 'Switches',
    description: 'Toggle switches for binary options.',
    component: SwitchesPage,
  },
    '/components/calendar': {
    id: '/components/calendar',
    title: 'Calendar',
    description: 'Showcase of calendar variations, states, and recommended usage.',
    component: CalendarPage,
  },
  '/components/slider': {
    id: '/components/slider',
    title: 'Slider',
    description: 'Carousel style slider components and behaviour.',
    component: SliderPage,
  },
  '/text-typography': {
    id: '/text-typography',
    title: 'Text and typography',
    description: 'Typography scale, font usage, and text utilities.',
    component: TextTypographyPage,
  },
}

const defaultRoute = '/dashboard'
const fallbackPage = pages[defaultRoute]

if (!fallbackPage) {
  throw new Error(`Missing navigation page definition for default route "${defaultRoute}"`)
}

const activeRoute = ref<string>(defaultRoute)

const setActiveRoute = (route: string) => {
  if (route in pages) {
    activeRoute.value = route
  }
}

const getPage = (route: string): PageInfo => pages[route] ?? fallbackPage

const activePage = computed(() => getPage(activeRoute.value))
const activeComponent = computed(() => activePage.value.component)

export const useNavigation = () => ({
  activeRoute,
  activePage,
  activeComponent,
  setActiveRoute,
  pages,
})
