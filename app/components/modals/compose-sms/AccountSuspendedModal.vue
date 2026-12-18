<template>
  <UiModal
    v-model:open="open"
    size="sm"
    :description="
      message ||
      'Your account has been suspended, so you can\'t send messages right now.'
    "
    :close-on-backdrop="false"
    :close-on-esc="false"
    @close="navigateTo('/dashboard/kyc')"
  >
    <template #header>
      <span
        class="flex size-10 items-center justify-center rounded-full bg-red-500/10 text-red-600 dark:text-red-400"
      >
        <ShieldBanIcon class="size-5" />
      </span>
      <h2 class="mt-4 text-lg leading-snug font-semibold">
        Your account is suspended
      </h2>
    </template>

    <template #footer="{ close }">
      <UiButton radius="lg" @click="close">
        {{ isKycInReview(user?.kyc_status) ? 'View status' : 'Submit KYC' }}
      </UiButton>
    </template>
  </UiModal>
</template>

<script setup lang="ts">
import { ShieldBanIcon } from '@lucide/vue'

defineProps<{
  message?: string
}>()

const open = defineModel<boolean>('open', { default: false })

const { user } = storeToRefs(useUserStore())
</script>
