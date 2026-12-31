<template>
  <UiModal
    v-model:open="open"
    size="sm"
    description="You'll get a new key, and your current one stops working straight away. Any app that uses it will fail until you update it with the new key."
    :close-on-backdrop="!loading"
    :close-on-esc="!loading"
  >
    <template #header>
      <span
        class="flex size-10 items-center justify-center rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400"
      >
        <RefreshCwIcon class="size-5" />
      </span>
      <h2 class="mt-4 text-lg leading-snug font-semibold">
        Rotate your API key?
      </h2>
    </template>

    <form :id="formId" novalidate @submit.prevent="onRotate">
      <UiInput
        v-model="password"
        type="password"
        name="password"
        label="Enter your password to confirm"
        autocomplete="current-password"
        :disabled="loading"
      />
    </form>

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
      <UiButton
        type="submit"
        :form="formId"
        radius="lg"
        :loading="loading"
        :disabled="!password"
      >
        Rotate key
      </UiButton>
    </template>
  </UiModal>
</template>

<script setup lang="ts">
import { RefreshCwIcon } from '@lucide/vue'
import { apiClient } from '@/repository/api'

const open = defineModel<boolean>('open', { default: false })

const { $toast } = useNuxtApp()
const { user } = storeToRefs(useUserStore())
const { validateSession } = useAuth()

const formId = useId()
const password = ref('')
const loading = ref(false)
const errorMessage = ref('')

watch(open, (isOpen) => {
  if (!isOpen) return
  password.value = ''
  errorMessage.value = ''
})

const onRotate = async () => {
  if (!password.value || loading.value) return
  try {
    loading.value = true
    errorMessage.value = ''
    const response = await apiClient.user.rotateApiKey({
      current_password: password.value,
    })
    if (response.status === 1) {
      if (response.api_token && user.value) {
        user.value = { ...user.value, api_token: response.api_token }
      } else {
        await validateSession()
      }
      $toast.success(response.msg || 'Your API key has been rotated.')
      open.value = false
    } else {
      errorMessage.value =
        response.msg || "We couldn't rotate your API key. Please try again."
    }
  } catch (err) {
    errorMessage.value = formatErrorResponse(err)
  } finally {
    loading.value = false
  }
}
</script>
