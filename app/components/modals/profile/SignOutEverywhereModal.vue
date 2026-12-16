<template>
  <UiModal
    v-model:open="open"
    size="sm"
    description="This signs you out on every device, including this one. You'll need to log in again to keep using Multitexter."
    :close-on-backdrop="!loading"
    :close-on-esc="!loading"
  >
    <template #header>
      <span
        class="flex size-10 items-center justify-center rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400"
      >
        <LogOutIcon class="size-5" />
      </span>
      <h2 class="mt-4 text-lg leading-snug font-semibold">
        Sign out everywhere?
      </h2>
    </template>

    <UiFormError v-if="errorMessage" :message="errorMessage" />

    <template #footer="{ close }">
      <UiButton
        variant="outline"
        radius="lg"
        :disabled="loading"
        @click="close"
      >
        Cancel
      </UiButton>
      <UiButton radius="lg" :loading="loading" @click="onSignOutAll">
        Sign out everywhere
      </UiButton>
    </template>
  </UiModal>
</template>

<script setup lang="ts">
import { LogOutIcon } from '@lucide/vue'
import { apiClient } from '@/repository/api'

const open = defineModel<boolean>('open', { default: false })

const loading = ref(false)
const errorMessage = ref('')

watch(open, (isOpen) => {
  if (isOpen) errorMessage.value = ''
})

const onSignOutAll = async () => {
  try {
    loading.value = true
    errorMessage.value = ''
    const response = await apiClient.auth.revokeAllSessions()
    if (response.status === 1) {
      open.value = false
      return navigateTo('/logout')
    }
    errorMessage.value =
      response.msg || "We couldn't sign you out everywhere. Please try again."
  } catch (err) {
    errorMessage.value = formatErrorResponse(err)
  } finally {
    loading.value = false
  }
}
</script>
