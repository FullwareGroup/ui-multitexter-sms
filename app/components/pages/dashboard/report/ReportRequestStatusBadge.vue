<template>
  <span
    :class="[
      'inline-flex items-center rounded-md px-2 py-1 text-xs font-semibold',
      meta.tone,
    ]"
  >
    {{ meta.label }}
  </span>
</template>

<script setup lang="ts">
import type { ReportRequestState } from '@/types/report'

const props = defineProps<{
  status: ReportRequestState
}>()

const statuses: Record<ReportRequestState, { label: string; tone: string }> = {
  pending: {
    label: 'Pending',
    tone: 'bg-amber-500/10 text-amber-700 dark:text-amber-400',
  },
  processing: {
    label: 'Processing',
    tone: 'bg-primary/10 text-primary',
  },
  ready_to_download: {
    label: 'Ready',
    tone: 'bg-green-500/10 text-green-700 dark:text-green-400',
  },
  failed: {
    label: 'Failed',
    tone: 'bg-red-500/10 text-red-700 dark:text-red-400',
  },
}

const meta = computed(() => statuses[props.status])
</script>
