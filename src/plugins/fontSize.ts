import type { App, InjectionKey, Ref } from 'vue'
import { ref, inject } from 'vue'

const STEPS = [0.9, 1, 1.1, 1.2, 1.3] as const
export type FontScale = (typeof STEPS)[number]

export interface FontSizeApi {
  scale: Ref<FontScale>
  increase: () => void
  decrease: () => void
  set: (value: FontScale) => void
  reset: () => void
}

const STORAGE_KEY = 'appFontScale'

export const FontSizeSymbol: InjectionKey<FontSizeApi> = Symbol('FontSize')

function applyScale(scale: number) {
  if (typeof document === 'undefined') return
  document.documentElement.style.setProperty('--font-scale', String(scale))
}

function readInitial(): FontScale {
  if (typeof window === 'undefined') return 1
  const raw = window.localStorage.getItem(STORAGE_KEY)
  const parsed = raw ? Number(raw) : 1
  return (STEPS.includes(parsed as FontScale) ? (parsed as FontScale) : 1)
}

export default {
  install(app: App) {
    const scale = ref<FontScale>(readInitial())
    applyScale(scale.value)

    const api: FontSizeApi = {
      scale,
      increase: () => {
        const idx = STEPS.indexOf(scale.value)
        const nextIdx = Math.min(idx + 1, STEPS.length - 1)
        const next = STEPS[nextIdx] as FontScale
        scale.value = next
        applyScale(next)
        if (typeof window !== 'undefined') window.localStorage.setItem(STORAGE_KEY, String(next))
      },
      decrease: () => {
        const idx = STEPS.indexOf(scale.value)
        const prevIdx = Math.max(idx - 1, 0)
        const prev = STEPS[prevIdx] as FontScale
        scale.value = prev
        applyScale(prev)
        if (typeof window !== 'undefined') window.localStorage.setItem(STORAGE_KEY, String(prev))
      },
      set: (value: FontScale) => {
        if (!STEPS.includes(value)) return
        scale.value = value
        applyScale(value)
        if (typeof window !== 'undefined') window.localStorage.setItem(STORAGE_KEY, String(value))
      },
      reset: () => {
        scale.value = 1
        applyScale(1)
        if (typeof window !== 'undefined') window.localStorage.removeItem(STORAGE_KEY)
      },
    }

    app.provide(FontSizeSymbol, api)
    // Also expose on globalProperties for convenience if needed
    // @ts-ignore
    app.config.globalProperties.$fontSize = api
  },
} as const

// Optional composable for components using <script setup>
export function useFontSize(): FontSizeApi {
  const inst = inject(FontSizeSymbol)
  if (!inst) {
    throw new Error('FontSize plugin not installed')
  }
  return inst
}
