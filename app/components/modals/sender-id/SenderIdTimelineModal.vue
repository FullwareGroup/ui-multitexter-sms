<template>
  <UiModal v-model:open="open" :title="title" :description="description">
    <div v-if="loading" class="space-y-4">
      <UiSkeleton class="h-28 w-full rounded-xl" />
      <UiSkeleton v-for="n in 3" :key="n" class="h-12 w-full rounded-lg" />
    </div>

    <EmptyState
      v-else-if="notFound"
      :icon="SearchXIcon"
      title="We couldn't find this request"
      :description="notFound"
    />

    <UiErrorState
      v-else-if="error"
      :description="error"
      @try-again="fetchTimeline"
    />

    <template v-else-if="status">
      <div class="border-border bg-background rounded-xl border p-4">
        <div class="flex flex-wrap items-center gap-x-3 gap-y-1">
          <SenderIdStatusBadge :phase="status.phase" :label="status.label" />
          <span
            v-if="status.phase === 'in_progress' && status.turnaround"
            class="text-muted-foreground text-xs"
          >
            {{ status.turnaround }}
          </span>
        </div>
        <p v-if="status.reason" class="mt-3">{{ status.reason }}</p>
        <p v-if="status.next_step" class="text-muted-foreground mt-1 text-xs">
          Next step:
          <span class="text-foreground font-medium">
            {{ status.next_step }}
          </span>
        </p>
      </div>

      <h3 class="mt-6 font-semibold">Timeline</h3>
      <ol class="mt-4">
        <li
          v-for="step in steps"
          :key="step.key"
          class="relative flex gap-3 pb-5 last:pb-0"
        >
          <span
            v-if="!step.current"
            aria-hidden="true"
            class="bg-border absolute top-7 bottom-1 left-3 w-px -translate-x-1/2"
          />
          <span
            aria-hidden="true"
            :class="[
              'relative flex size-6 shrink-0 items-center justify-center rounded-full',
              step.current
                ? senderIdPhaseTone(status.phase)
                : 'bg-primary/10 text-primary',
            ]"
          >
            <component :is="currentIcon" v-if="step.current" class="size-3.5" />
            <span v-else class="size-2 rounded-full bg-current" />
          </span>
          <div class="min-w-0 pt-0.5">
            <p class="font-medium">{{ step.label }}</p>
            <p v-if="step.reason" class="text-muted-foreground mt-0.5">
              {{ step.reason }}
            </p>
            <p class="text-muted-foreground mt-1 text-xs">
              {{ [step.by, step.when].filter(Boolean).join(' · ') }}
            </p>
          </div>
        </li>
      </ol>
    </template>

    <template #footer="{ close }">
      <UiButton variant="outline" radius="lg" @click="close">Close</UiButton>
      <UiButton v-if="timeline?.can_resubmit" radius="lg" @click="resubmit">
        <template #leading>
          <RotateCcwIcon class="size-4" />
        </template>
        Resubmit
      </UiButton>
    </template>
  </UiModal>
</template>

<script setup lang="ts">
import {
  CheckIcon,
  ClockIcon,
  RotateCcwIcon,
  SearchXIcon,
  XIcon,
} from '@lucide/vue'
import { apiClient } from '@/repository/api'
import type { SenderIdTimeline, SenderIdTimelineEvent } from '@/types/sender-id'

const props = defineProps<{
  id: number | null
  sender?: string
}>()

const open = defineModel<boolean>('open', { default: false })

const emit = defineEmits<{
  resubmit: [id: number]
}>()

const actors: Record<SenderIdTimelineEvent['actor'], string> = {
  you: 'You',
  admin: 'Multitexter team',
  system: 'Automatic',
}

const icons = {
  in_progress: ClockIcon,
  approved: CheckIcon,
  rejected: XIcon,
}

const timeline = ref<SenderIdTimeline | null>(null)
const loading = ref(false)
const error = ref('')
const notFound = ref('')

const status = computed(() => timeline.value?.current_status)
const currentIcon = computed(
  () => (status.value && icons[status.value.phase]) || ClockIcon,
)

const formatDate = (value: string | null | undefined, pattern: string) =>
  value ? useDateFormat(value, pattern).value : ''

const title = computed(
  () => timeline.value?.sender || props.sender || 'Sender ID request',
)

const description = computed(() => {
  const submitted = formatDate(timeline.value?.submitted_at, 'Do MMMM YYYY')
  return submitted ? `Submitted ${submitted}` : undefined
})

const steps = computed(() => {
  const events = timeline.value?.timeline ?? []
  return events.map((event, index) => ({
    key: `${index}-${event.code}`,
    label: event.label,
    reason: event.reason,
    by: actors[event.actor] ?? '',
    when: formatDate(event.at, 'Do MMM YYYY, h:mm A'),
    current: index === events.length - 1,
  }))
})

const resubmit = () => {
  if (timeline.value) emit('resubmit', timeline.value.id)
}

let request = 0

const fetchTimeline = async () => {
  if (!props.id) return
  const thisRequest = ++request
  try {
    loading.value = true
    error.value = ''
    notFound.value = ''
    timeline.value = null
    const response = await apiClient.senderId.fetchSenderIdTimeline(props.id)
    if (thisRequest !== request) return
    if (response.status === 1) timeline.value = response.data
    else
      error.value =
        response.msg || "We couldn't load this request. Please try again."
  } catch (err: any) {
    if (thisRequest !== request) return
    if (err?.response?.status === 404)
      notFound.value = formatErrorResponse(err) || 'Sender name not found'
    else error.value = "We couldn't load this request. Please try again."
  } finally {
    if (thisRequest === request) loading.value = false
  }
}

watch(
  [open, () => props.id],
  ([isOpen]) => {
    if (isOpen) fetchTimeline()
  },
  { immediate: true },
)
</script>
