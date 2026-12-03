<template>
  <UiModal
    v-model:open="open"
    size="sm"
    :description="description"
    :close-on-backdrop="!loading"
    :close-on-esc="!loading"
  >
    <template #header>
      <span
        class="flex size-10 items-center justify-center rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400"
      >
        <CalendarClockIcon class="size-5" />
      </span>
      <h2 class="mt-4 text-lg leading-snug font-semibold">
        Reactivate your account?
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
      <UiButton radius="lg" :loading="loading" @click="onReactivate">
        Reactivate account
      </UiButton>
    </template>
  </UiModal>
</template>

<script setup lang="ts">
import { CalendarClockIcon } from '@lucide/vue'
import { apiClient } from '@/repository/api'
import type { LoginReq } from '@/types/auth'

const props = defineProps<{
  credentials: LoginReq
  deletionDate?: string
}>()

const open = defineModel<boolean>('open', { default: false })

const emit = defineEmits<{
  reactivated: []
}>()

const { $toast } = useNuxtApp()

const loading = ref(false)
const errorMessage = ref('')

const description = computed(() => {
  const formatted = props.deletionDate
    ? useDateFormat(props.deletionDate, 'D MMMM YYYY').value
    : ''
  const date = formatted === 'Invalid Date' ? props.deletionDate : formatted
  return date
    ? `This account is scheduled for deletion on ${date}. Reactivate it to continue using it.`
    : 'This account is scheduled for deletion. Reactivate it to continue using it.'
})

watch(open, (isOpen) => {
  if (isOpen) errorMessage.value = ''
})

const onReactivate = async () => {
  try {
    loading.value = true
    errorMessage.value = ''
    const response = await apiClient.user.reactivateAccount(props.credentials)
    if (response.status === 1) {
      $toast.success(response.msg || 'Your account has been reactivated.')
      open.value = false
      emit('reactivated')
    } else {
      errorMessage.value =
        response.msg || "We couldn't reactivate your account. Please try again."
    }
  } catch (err) {
    errorMessage.value = formatErrorResponse(err)
  } finally {
    loading.value = false
  }
}
</script>
