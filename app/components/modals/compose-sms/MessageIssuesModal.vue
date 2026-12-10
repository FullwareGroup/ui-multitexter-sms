<template>
  <UiModal
    v-model:open="open"
    size="md"
    :description="message || copy.fallback"
  >
    <template #header>
      <span
        class="flex size-10 items-center justify-center rounded-full"
        :class="copy.tone"
      >
        <component :is="copy.icon" class="size-5" />
      </span>
      <h2 class="mt-4 text-lg leading-snug font-semibold">{{ copy.title }}</h2>
    </template>

    <ul v-if="sortedIssues.length" class="space-y-3">
      <li
        v-for="(issue, index) in sortedIssues"
        :key="`${issue.code}-${index}`"
        class="border-border flex gap-3 rounded-xl border p-4"
      >
        <component
          :is="severities[issue.severity].icon"
          class="mt-0.5 size-4 shrink-0"
          :class="severities[issue.severity].text"
        />
        <div class="min-w-0">
          <p class="text-foreground font-medium">{{ issue.message }}</p>
          <p v-if="issue.suggestion" class="text-muted-foreground mt-1">
            {{ issue.suggestion }}
          </p>
        </div>
      </li>
    </ul>

    <template #footer="{ close }">
      <UiButton
        :variant="blocked ? 'primary' : 'outline'"
        radius="lg"
        @click="close"
      >
        Edit message
      </UiButton>
      <UiButton v-if="!blocked" radius="lg" @click="onConfirm">
        Send anyway
      </UiButton>
    </template>
  </UiModal>
</template>

<script setup lang="ts">
import { CircleXIcon, InfoIcon, TriangleAlertIcon } from '@lucide/vue'
import type {
  MessageIssueSeverity,
  MessageValidationIssue,
} from '@/types/message'

const props = defineProps<{
  issues: MessageValidationIssue[]
  message?: string
}>()

const open = defineModel<boolean>('open', { default: false })

const emit = defineEmits<{
  confirm: []
}>()

const severities = {
  error: {
    icon: CircleXIcon,
    text: 'text-red-600 dark:text-red-400',
    rank: 0,
  },
  warning: {
    icon: TriangleAlertIcon,
    text: 'text-amber-700 dark:text-amber-400',
    rank: 1,
  },
  info: {
    icon: InfoIcon,
    text: 'text-primary',
    rank: 2,
  },
} satisfies Record<MessageIssueSeverity, unknown>

const blocked = computed(() =>
  props.issues.some((issue) => issue.severity === 'error'),
)

const sortedIssues = computed(() =>
  props.issues
    .filter((issue) => issue.severity in severities)
    .sort((a, b) => severities[a.severity].rank - severities[b.severity].rank),
)

const copy = computed(() =>
  blocked.value
    ? {
        icon: CircleXIcon,
        tone: 'bg-red-500/10 text-red-600 dark:text-red-400',
        title: "This message can't be sent yet",
        fallback: 'Fix the issues below, then try again.',
      }
    : {
        icon: TriangleAlertIcon,
        tone: 'bg-amber-500/10 text-amber-700 dark:text-amber-400',
        title: 'Check your message before sending',
        fallback: 'We found a few things that may need your attention.',
      },
)

const onConfirm = () => {
  open.value = false
  emit('confirm')
}
</script>
