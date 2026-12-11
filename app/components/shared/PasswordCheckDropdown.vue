<template>
  <div
    ref="panel"
    :class="[panelClasses, !visible && 'hidden -translate-y-1 opacity-0']"
    :style="panelStyle"
  >
    <p class="text-muted-foreground text-xs font-medium">Your password needs</p>
    <ul class="mt-2 space-y-1.5">
      <li
        v-for="rule in rules"
        :key="rule.label"
        :class="[
          'flex items-center gap-2 text-xs transition-colors duration-200',
          rule.met
            ? 'text-emerald-600 dark:text-emerald-400'
            : 'text-muted-foreground',
        ]"
      >
        <CircleCheckIcon v-if="rule.met" class="size-3.5 shrink-0" />
        <CircleIcon v-else class="size-3.5 shrink-0" />
        <span class="sr-only">{{ rule.met ? 'Done:' : 'Missing:' }}</span>
        {{ rule.label }}
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { CircleCheckIcon, CircleIcon } from '@lucide/vue'

const { password, open } = defineProps<{
  password: string
  open: boolean
}>()

const rules = computed(() => {
  const value = (password ?? '').trim()
  return [
    { label: 'At least 12 characters', met: value.length >= 12 },
    { label: 'One uppercase letter', met: /[A-Z]/.test(value) },
    { label: 'One number', met: /\d/.test(value) },
    { label: 'One special character', met: /[^A-Za-z0-9]/.test(value) },
  ]
})

const allMet = computed(() => rules.value.every((rule) => rule.met))
const visible = computed(() => open && !allMet.value)

const GAP = 8
const panelEl = useTemplateRef<HTMLDivElement>('panel')
const panelStyle = ref<Record<string, string>>({})

function position() {
  const panel = panelEl.value
  const input = panel?.parentElement?.querySelector('input')
  if (!panel || !input) return
  const field = (input.parentElement ?? input).getBoundingClientRect()
  const viewport = document.documentElement.clientHeight
  const below = viewport - field.bottom - GAP * 2
  const above = field.top - GAP * 2
  const flip = panel.offsetHeight > below && above > below
  panelStyle.value = {
    left: `${field.left}px`,
    width: `${field.width}px`,
    top: flip ? 'auto' : `${field.bottom + GAP}px`,
    bottom: flip ? `${viewport - field.top + GAP}px` : 'auto',
  }
}

function stopTracking() {
  window.removeEventListener('scroll', position, true)
  window.removeEventListener('resize', position)
}

watch(
  visible,
  (isVisible) => {
    if (isVisible) {
      position()
      window.addEventListener('scroll', position, {
        capture: true,
        passive: true,
      })
      window.addEventListener('resize', position)
    } else {
      stopTracking()
    }
  },
  { flush: 'post' },
)

onBeforeUnmount(stopTracking)

const panelClasses =
  'pointer-events-none fixed z-60 rounded-lg border border-border bg-surface p-3 text-foreground shadow-lg ' +
  'transition-[opacity,translate,display] transition-discrete duration-150 ease-out ' +
  'starting:-translate-y-1 starting:opacity-0'
</script>
