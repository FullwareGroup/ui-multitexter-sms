<template>
  <UiModal
    v-model:open="open"
    size="sm"
    title="Clear all notifications?"
    description="This deletes every notification on your account, read and unread. This can't be undone."
    :close-on-backdrop="!loading"
    :close-on-esc="!loading"
  >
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
        variant="danger"
        radius="lg"
        :loading="loading"
        @click="onClear"
      >
        Clear all
      </UiButton>
    </template>
  </UiModal>
</template>

<script setup lang="ts">
import { apiClient } from '@/repository/api'

const open = defineModel<boolean>('open', { default: false })

const emit = defineEmits<{
  cleared: []
}>()

const { $toast } = useNuxtApp()
const loading = ref(false)

const onClear = async () => {
  try {
    loading.value = true
    const response = await apiClient.notification.clearAll()
    if (response.status === 1) {
      emit('cleared')
      $toast.success(response.msg || 'All notifications cleared.')
      open.value = false
    } else {
      $toast.error(
        response.msg ||
          "We couldn't clear your notifications. Please try again.",
      )
    }
  } catch (err) {
    $toast.error(formatErrorResponse(err))
  } finally {
    loading.value = false
  }
}
</script>
