<template>
  <section class="border-border bg-surface rounded-2xl border p-6 sm:p-8">
    <div class="flex gap-4">
      <span
        :class="[
          'flex size-10 shrink-0 items-center justify-center rounded-full',
          state.tone,
        ]"
      >
        <component :is="state.icon" class="size-5" />
      </span>
      <div class="min-w-0 flex-1">
        <h2 class="leading-snug font-semibold">{{ state.title }}</h2>
        <p v-if="message" class="text-muted-foreground mt-1 text-sm">
          {{ message }}
        </p>
        <dl
          v-if="dates.length"
          class="text-muted-foreground mt-3 flex flex-wrap gap-x-6 gap-y-1 text-xs"
        >
          <div v-for="item in dates" :key="item.label" class="flex gap-1">
            <dt>{{ item.label }}</dt>
            <dd class="text-foreground font-medium">{{ item.value }}</dd>
          </div>
        </dl>
      </div>
    </div>

    <div
      v-if="reason"
      :class="[
        'mt-5 flex gap-3 rounded-xl p-4 text-sm leading-relaxed',
        reason.box,
      ]"
    >
      <CircleAlertIcon :class="['mt-0.5 size-4 shrink-0', reason.icon]" />
      <div>
        <p class="font-medium">{{ reason.title }}</p>
        <p class="text-muted-foreground mt-0.5">{{ reason.text }}</p>
      </div>
    </div>

    <UiButton
      v-if="status === 'active' || status === 'never_kyc_before'"
      radius="lg"
      class="mt-6"
      @click="navigateTo('/dashboard/compose-sms')"
    >
      Go to Compose SMS
    </UiButton>
  </section>
</template>

<script setup lang="ts">
import {
  CircleAlertIcon,
  CircleXIcon,
  FileClockIcon,
  FileSearchIcon,
  ShieldBanIcon,
  ShieldCheckIcon,
} from '@lucide/vue'
import type { Component } from 'vue'
import type { KycAccountStatus, KycSubmission } from '@/types/kyc'

const props = defineProps<{
  status: KycAccountStatus
  message: string
  submission: KycSubmission | null
}>()

const GREEN = 'bg-green-500/10 text-green-700 dark:text-green-400'
const AMBER = 'bg-amber-500/10 text-amber-700 dark:text-amber-400'
const RED = 'bg-red-500/10 text-red-600 dark:text-red-400'

const states: Record<
  KycAccountStatus,
  { icon: Component; tone: string; title: string }
> = {
  never_kyc_before: {
    icon: ShieldCheckIcon,
    tone: GREEN,
    title: 'Your account is in good standing',
  },
  suspended: {
    icon: ShieldBanIcon,
    tone: RED,
    title: 'Your account is suspended',
  },
  kyc_submitted: {
    icon: FileClockIcon,
    tone: AMBER,
    title: "We've received your documents",
  },
  under_review: {
    icon: FileSearchIcon,
    tone: AMBER,
    title: "We're reviewing your documents",
  },
  additional_information_required: {
    icon: CircleAlertIcon,
    tone: AMBER,
    title: 'We need more information',
  },
  rejected: {
    icon: CircleXIcon,
    tone: RED,
    title: "We couldn't verify your documents",
  },
  active: {
    icon: ShieldCheckIcon,
    tone: GREEN,
    title: 'Your account is active again',
  },
}

const state = computed(
  () =>
    states[props.status] ?? {
      icon: CircleAlertIcon,
      tone: AMBER,
      title: 'Account verification',
    },
)

const formatDate = (value: string) =>
  useDateFormat(value, 'Do MMM YYYY, h:mm a').value

const dates = computed(() => {
  const submission = props.submission
  if (!submission) return []
  return [
    { label: 'Submitted', value: submission.submitted_at },
    { label: 'Reviewed', value: submission.reviewed_at },
  ]
    .filter((item): item is { label: string; value: string } => !!item.value)
    .map(({ label, value }) => ({ label, value: formatDate(value) }))
})

const reason = computed(() => {
  const text = props.submission?.rejection_reason
  if (!text) return null
  if (props.status === 'rejected')
    return {
      title: "Why it wasn't approved",
      text,
      box: 'bg-red-500/10',
      icon: 'text-red-600 dark:text-red-400',
    }
  if (props.status === 'additional_information_required')
    return {
      title: 'What we need from you',
      text,
      box: 'bg-amber-500/10',
      icon: 'text-amber-700 dark:text-amber-400',
    }
  return null
})
</script>
