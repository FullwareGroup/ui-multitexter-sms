<template>
  <UiModal
    v-model:open="open"
    size="sm"
    title="Update this report?"
    :description="description"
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
      <UiButton radius="lg" :loading="loading" @click="onUpdate">
        Update report
      </UiButton>
    </template>
  </UiModal>
</template>

<script setup lang="ts">
import { apiClient } from '@/repository/api'
import type { ReportRequest } from '@/types/report'

const props = defineProps<{
  request: ReportRequest | null
}>()

const open = defineModel<boolean>('open', { default: false })

const emit = defineEmits<{
  updated: []
}>()

const { $toast } = useNuxtApp()
const loading = ref(false)

const description = computed(
  () =>
    `We'll prepare it again with the latest delivery statuses. The current file will be removed, so you can't download it until the new one is ready. You've updated this report ${props.request?.update_to_latest_count ?? 0} of ${props.request?.update_to_latest_max_times ?? 0} times.`,
)

const onUpdate = async () => {
  if (!props.request) return
  try {
    loading.value = true
    const response = await apiClient.report.updateToLatest(props.request.id)
    if (response.status === 1) {
      emit('updated')
      $toast.success(response.msg)
      open.value = false
    } else {
      $toast.error(
        response.msg || "We couldn't update this report. Please try again.",
      )
    }
  } catch (err) {
    $toast.error(formatErrorResponse(err))
  } finally {
    loading.value = false
  }
}
</script>
