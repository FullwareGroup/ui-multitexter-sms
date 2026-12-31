<template>
  <div
    :class="[
      'flex flex-col gap-3 rounded-xl border p-4 text-sm sm:flex-row sm:items-center',
      notice.box,
    ]"
  >
    <div class="flex min-w-0 flex-1 gap-3">
      <component
        :is="notice.icon"
        :class="['mt-0.5 size-4 shrink-0', notice.tone]"
      />
      <div class="min-w-0">
        <p class="font-medium">{{ notice.title }}</p>
        <p class="text-muted-foreground mt-0.5">{{ notice.description }}</p>
      </div>
    </div>
    <UiButton
      variant="outline"
      size="sm"
      radius="lg"
      class="self-start sm:self-auto"
      @click="navigateTo('/dashboard/kyc')"
    >
      {{ notice.action }}
    </UiButton>
  </div>
</template>

<script setup lang="ts">
import { FileSearchIcon, ShieldBanIcon } from '@lucide/vue'

const { user } = storeToRefs(useUserStore())

const notice = computed(() =>
  isKycInReview(user.value?.kyc_status)
    ? {
        icon: FileSearchIcon,
        box: 'border-amber-500/20 bg-amber-500/10',
        tone: 'text-amber-700 dark:text-amber-400',
        title: "We're reviewing your documents",
        description:
          "Your account is still suspended, so you can't send messages yet. We'll email you once we've made a decision.",
        action: 'View status',
      }
    : {
        icon: ShieldBanIcon,
        box: 'border-red-500/20 bg-red-500/10',
        tone: 'text-red-600 dark:text-red-400',
        title: 'Your account is suspended',
        description:
          "You can't send messages right now. Submit your KYC details so we can verify your identity and restore your account.",
        action: 'Submit KYC',
      },
)
</script>
