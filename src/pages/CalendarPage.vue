<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { VCalendar } from 'vuetify/labs/VCalendar'

type CalendarView = 'month' | 'week' | 'day' | '4day' | 'category' | 'custom-daily' | 'custom-weekly'

type CalendarEventItem = {
  name?: string
  details?: string
  color?: string
  start: Date
  end: Date
  timed?: boolean
}

const calendar = ref<InstanceType<typeof VCalendar> | null>(null)

const typeToLabel: Record<CalendarView, string> = {
  month: 'Month',
  week: 'Week',
  day: 'Day',
  '4day': '4 Days',
  category: 'Category',
  'custom-daily': 'Daily',  
  'custom-weekly': 'Weekly',
}
const colors = [
  'var(--primary-color)', 
  'var(--core)',
  'var(--color-success)',
  'var(--green-100)',
  'var(--green-700)',
  'var(--gray-700)',
  'var(--text-color)',
]
const names = ['Meeting', 'Holiday', 'PTO', 'Travel', 'Event', 'Birthday', 'Conference', 'Party']

const focus = ref('')
const type = ref<CalendarView>('month')
const selectedEvent = ref<Partial<CalendarEventItem>>({})
const selectedElement = ref<any>(null)
const selectedOpen = ref(false)
const events = ref<CalendarEventItem[]>([])

onMounted(() => {
  calendar.value?.checkChange?.()
})

function viewDay (nativeEvent: Event, { date }: { date: string }) {
  // use nativeEvent to avoid unused-parameter error
  nativeEvent.stopPropagation()
  focus.value = date
  type.value = 'day'
}
function getEventColor (event: Record<string, unknown>) {
  return (event as CalendarEventItem).color
}
function setToday () {
  focus.value = ''
}
function prev () {
  calendar.value?.prev?.()
}
function next () {
  calendar.value?.next?.()
}
function showEvent (nativeEvent: Event, { event }: { event: Record<string, unknown> }) {
  const calendarEvent = event as CalendarEventItem
  const open = () => {
    selectedEvent.value = calendarEvent
    selectedElement.value = nativeEvent.target
    requestAnimationFrame(() => requestAnimationFrame(() => selectedOpen.value = true))
  }
  if (selectedOpen.value) {
    selectedOpen.value = false
    requestAnimationFrame(() => requestAnimationFrame(() => open()))
  } else {
    open()
  }
  nativeEvent.stopPropagation()
}
function updateRange ({ start, end }: { start: { date: string }; end: { date: string } }) {
  const _events: CalendarEventItem[] = []
  const min = new Date(`${start.date}T00:00:00`)
  const max = new Date(`${end.date}T23:59:59`)
  const days = (max.getTime() - min.getTime()) / 86400000
  const eventCount = rnd(days, days + 20)
  for (let i = 0; i < eventCount; i++) {
    const allDay = rnd(0, 3) === 0
    const firstTimestamp = rnd(min.getTime(), max.getTime())
    const first = new Date(firstTimestamp - (firstTimestamp % 900000))
    const secondTimestamp = rnd(2, allDay ? 288 : 8) * 900000
    const second = new Date(first.getTime() + secondTimestamp)
    _events.push({
      name: names[rnd(0, names.length - 1)],
      start: first,
      end: second,
      color: colors[rnd(0, colors.length - 1)],
      timed: !allDay,
    })
  }
  events.value = _events
}
function rnd (a: number, b: number) {
  return Math.floor((b - a + 1) * Math.random()) + a
}
</script>

<template>
   <v-card class="dp-card">
 <v-row class="fill-height">
    <v-col>
      <v-sheet height="64">
        <v-toolbar flat>
          <v-btn
            class="me-4"
            color="grey-darken-2"
            variant="outlined"
            @click="setToday"
          >
            Today
          </v-btn>
          <v-btn
            color="grey-darken-2"
            size="small"
            variant="text"
            icon
            @click="prev"
          >
            <v-icon size="small">
              mdi-chevron-left
            </v-icon>
          </v-btn>
          <v-btn
            color="grey-darken-2"
            size="small"
            variant="text"
            icon
            @click="next"
          >
            <v-icon size="small">
              mdi-chevron-right
            </v-icon>
          </v-btn>
          <v-toolbar-title v-if="calendar">
            {{ calendar.title }}
          </v-toolbar-title>
          <v-menu location="bottom end">
            <template v-slot:activator="{ props }">
              <v-btn
                color="grey-darken-2"
                variant="outlined"
                v-bind="props"
              >
                <span>{{ typeToLabel[type] }}</span>
                <v-icon end>
                  mdi-menu-down
                </v-icon>
              </v-btn>
            </template>
            <v-list>
              <v-list-item @click="type = 'day'">
                <v-list-item-title>Day</v-list-item-title>
              </v-list-item>
              <v-list-item @click="type = 'week'">
                <v-list-item-title>Week</v-list-item-title>
              </v-list-item>
              <v-list-item @click="type = 'month'">
                <v-list-item-title>Month</v-list-item-title>
              </v-list-item>
              <v-list-item @click="type = '4day'">
                <v-list-item-title>4 days</v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>
        </v-toolbar>
      </v-sheet>
      <v-sheet height="600">
        <v-calendar
          ref="calendar"
          v-model="focus"
          :event-color="getEventColor"
          :events="events"
          :type="type"
          color="primary"
          @change="updateRange"
          @click:date="viewDay"
          @click:event="showEvent"
          @click:more="viewDay"
        ></v-calendar>
        <v-menu
          v-model="selectedOpen"
          :activator="selectedElement"
          :close-on-content-click="false"
          location="end"
        >
          <v-card
            color="grey-lighten-4"
            min-width="350px"
            flat
          >
            <v-toolbar
              :color="selectedEvent.color"
              dark
            >
              <v-btn icon>
                <v-icon>mdi-pencil</v-icon>
              </v-btn>
              <v-toolbar-title v-html="selectedEvent.name"></v-toolbar-title>
              <v-btn icon>
                <v-icon>mdi-heart</v-icon>
              </v-btn>
              <v-btn icon>
                <v-icon>mdi-dots-vertical</v-icon>
              </v-btn>
            </v-toolbar>
            <v-card-text>
              <span v-html="selectedEvent.details"></span>
            </v-card-text>
            <v-card-actions>
              <v-btn
                color="secondary"
                variant="text"
                @click="selectedOpen = false"
              >
                Cancel
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-menu>
      </v-sheet>
    </v-col>
  </v-row>
  </v-card>

</template>
