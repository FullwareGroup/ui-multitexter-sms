<template>
  <span
    :class="[
      'inline-flex items-center rounded-md px-2 py-1 text-xs font-semibold',
      senderIdPhaseTone(phase),
    ]"
  >
    {{ label }}
  </span>
</template>

<script setup lang="ts">
import type { SenderIdPhase } from '@/types/sender-id'

const { phase, label } = defineProps<{
  phase: SenderIdPhase
  label: string
}>()
</script>
