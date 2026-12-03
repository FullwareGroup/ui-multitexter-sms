<template>
  <UiModal
    v-model:open="open"
    size="sm"
    :description="`This account is scheduled for deletion on ${date}. Reactivate it to continue using it.`"
    @close="navigateTo('/logout')"
  >
    <template #header>
      <span
        class="flex size-10 items-center justify-center rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400"
      >
        <CalendarClockIcon class="size-5" />
      </span>
      <h2 class="mt-4 text-lg leading-snug font-semibold">
        Account scheduled for deletion
      </h2>
    </template>

    <div
      class="border-border bg-background divide-border divide-y rounded-xl border"
    >
      <div class="flex items-center justify-between gap-4 px-4 py-3">
        <div class="text-muted-foreground flex items-center gap-2">
          <CalendarClockIcon class="size-4 shrink-0" />
          Deletion date
        </div>
        <div class="font-semibold">{{ date }}</div>
      </div>
      <div class="flex items-center justify-between gap-4 px-4 py-3">
        <div class="text-muted-foreground flex items-center gap-2">
          <CoinsIcon class="size-4 shrink-0" />
          Units forfeited
        </div>
        <div class="font-semibold tabular-nums">
          {{ formatNumberWithComma(balanceForfeited) }}
        </div>
      </div>
    </div>

    <template #footer="{ close }">
      <UiButton radius="lg" @click="close">Got it</UiButton>
    </template>
  </UiModal>
</template>

<script setup lang="ts">
import { CalendarClockIcon, CoinsIcon } from '@lucide/vue'

const props = defineProps<{
  deletionDate: string
  balanceForfeited: number
}>()

const open = defineModel<boolean>('open', { default: false })

const date = computed(() => {
  const formatted = useDateFormat(props.deletionDate, 'D MMMM YYYY').value
  return formatted === 'Invalid Date' ? props.deletionDate : formatted
})
</script>
