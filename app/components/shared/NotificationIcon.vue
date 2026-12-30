<template>
  <span
    :class="[
      'flex size-8 shrink-0 items-center justify-center rounded-full',
      variant.tone,
    ]"
  >
    <component :is="variant.icon" class="size-4" />
  </span>
</template>

<script setup lang="ts">
import {
  CircleAlertIcon,
  CircleCheckIcon,
  InfoIcon,
  TriangleAlertIcon,
} from '@lucide/vue'

const props = defineProps<{
  severity: string
}>()

const variants = {
  info: { icon: InfoIcon, tone: 'bg-primary/10 text-primary' },
  success: {
    icon: CircleCheckIcon,
    tone: 'bg-green-500/10 text-green-700 dark:text-green-400',
  },
  warning: {
    icon: TriangleAlertIcon,
    tone: 'bg-amber-500/10 text-amber-700 dark:text-amber-400',
  },
  error: {
    icon: CircleAlertIcon,
    tone: 'bg-red-500/10 text-red-700 dark:text-red-400',
  },
}

const variant = computed(
  () => variants[props.severity as keyof typeof variants] ?? variants.info,
)
</script>
