<template>
  <UiModal
    v-model:open="open"
    size="sm"
    :hide-close="!broadcast.closeable"
    :close-on-esc="broadcast.closeable"
    :close-on-backdrop="broadcast.closeable"
    @close="emit('dismiss', broadcast)"
  >
    <template #header>
      <div class="flex items-start gap-3">
        <span
          class="flex size-9 shrink-0 items-center justify-center rounded-lg"
          :style="{ backgroundColor: `${color}1a`, color }"
        >
          <component :is="broadcastIcon(broadcast.category)" class="size-4.5" />
        </span>
        <h2 class="pt-1 text-lg leading-snug font-semibold">
          {{ broadcast.title }}
        </h2>
      </div>
    </template>

    <p class="text-muted-foreground whitespace-pre-line">
      {{ broadcast.message }}
    </p>

    <template v-if="broadcast.closeable" #footer="{ close }">
      <UiButton radius="lg" @click="close">Got it</UiButton>
    </template>
  </UiModal>
</template>

<script setup lang="ts">
import type { Broadcast } from '@/types/broadcast'

const props = defineProps<{
  broadcast: Broadcast
}>()

const open = defineModel<boolean>('open', { default: false })

const emit = defineEmits<{
  dismiss: [broadcast: Broadcast]
}>()

const color = computed(() => broadcastColor(props.broadcast.color))
</script>
