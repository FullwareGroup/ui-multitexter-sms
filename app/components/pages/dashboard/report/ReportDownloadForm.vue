<template>
  <form
    novalidate
    class="border-border bg-surface max-w-2xl rounded-2xl border p-6 sm:p-8"
    @submit="onSubmit"
  >
    <div class="grid gap-5 sm:grid-cols-2">
      <UiDatePicker
        v-model="startDate"
        name="startDate"
        label="From"
        type="date"
        format="D MMM YYYY"
        value-type="YYYY-MM-DD"
        placeholder="Start date"
        :disabled-date="isUnavailableStart"
        :error="errors.startDate"
      />
      <UiDatePicker
        v-model="endDate"
        name="endDate"
        label="To"
        type="date"
        format="D MMM YYYY"
        value-type="YYYY-MM-DD"
        placeholder="End date"
        :disabled-date="isUnavailableEnd"
        :error="errors.endDate"
      />
      <UiInput
        v-model="senderName"
        name="senderName"
        label="Sender name (optional)"
        placeholder="e.g. MyBrand"
        spellcheck="false"
        :error="errors.senderName"
      />
      <UiSelect
        v-model="status"
        name="status"
        label="Status"
        :options="statusOptions"
      />
      <UiInput
        v-model="recipients"
        name="recipients"
        label="Recipients (optional)"
        placeholder="e.g. 08012345678, 08098765432"
        hint="Separate multiple numbers with commas."
        class="sm:col-span-2"
        :error="errors.recipients"
      />
    </div>

    <UiFormError v-if="errorMessage" :message="errorMessage" />

    <div
      v-if="readyReportId"
      class="border-border mt-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border p-4"
    >
      <p class="text-sm">This report is already ready for download.</p>
      <UiButton
        variant="outline"
        radius="lg"
        :loading="downloading"
        @click="download(readyReportId)"
      >
        <template #leading>
          <DownloadIcon class="size-4" />
        </template>
        Download CSV
      </UiButton>
    </div>

    <div class="mt-6 flex justify-end">
      <UiButton type="submit" radius="lg" :loading="loading">
        Request report
      </UiButton>
    </div>
  </form>
</template>

<script setup lang="ts">
import * as Yup from 'yup'
import { useField, useForm } from 'vee-validate'
import { DownloadIcon } from '@lucide/vue'
import { apiClient } from '@/repository/api'
import type { SelectOption } from '@/components/ui/UiSelect.vue'
import type { RequestReportRes } from '@/types/report'

const { $toast } = useNuxtApp()

const statusOptions: SelectOption[] = [
  { value: '', label: 'Any status' },
  { value: '1', label: 'Delivered' },
  { value: '2', label: 'Sent' },
  { value: '18', label: 'DeliveredPP' },
]

const today = new Date(new Date().setHours(0, 0, 0, 0))
const toDate = (value: string) => new Date(`${value}T00:00`)

const schema = Yup.object({
  startDate: Yup.string().required('Pick a start date'),
  endDate: Yup.string().required('Pick an end date'),
  senderName: Yup.string().trim(),
  recipients: Yup.string().trim(),
  status: Yup.string(),
})

const {
  errors,
  values: form,
  handleSubmit,
} = useForm({
  validationSchema: schema,
  initialValues: {
    startDate: '',
    endDate: '',
    senderName: '',
    recipients: '',
    status: '',
  },
})
const { value: startDate } = useField<string>('startDate')
const { value: endDate } = useField<string>('endDate')
const { value: senderName } = useField<string>('senderName')
const { value: recipients } = useField<string>('recipients')
const { value: status } = useField<string>('status')
const loading = ref(false)
const downloading = ref(false)
const errorMessage = ref('')
const readyReportId = ref<number | null>(null)

watch(form, () => (readyReportId.value = null))

const isUnavailableStart = (date: Date) =>
  date > today || (!!endDate.value && date > toDate(endDate.value))

const isUnavailableEnd = (date: Date) =>
  date > today || (!!startDate.value && date < toDate(startDate.value))

const download = async (id: number) => {
  try {
    downloading.value = true
    errorMessage.value = ''
    const file = await apiClient.report.downloadReport(id)
    const url = URL.createObjectURL(file)
    const link = document.createElement('a')
    link.href = url
    link.download = `delivery-report-${id}.csv`
    link.click()
    URL.revokeObjectURL(url)
  } catch (err) {
    errorMessage.value = formatErrorResponse(err)
  } finally {
    downloading.value = false
  }
}

const onSubmit = handleSubmit(async (values) => {
  try {
    loading.value = true
    errorMessage.value = ''
    readyReportId.value = null
    const response = await apiClient.report.requestReport({
      startDate: values.startDate,
      endDate: values.endDate,
      senderName: values.senderName?.trim() ?? '',
      recipients: splitRecipients(values.recipients)
        .map(formatPhoneNumber)
        .join(','),
      status: Number(values.status) || 0,
    })

    if (response.status === 1) {
      $toast.success(response.msg)
    } else if (response.status === 2) {
      errorMessage.value =
        'No messages were sent in this period. Try a wider date range or fewer filters.'
    } else {
      errorMessage.value =
        response.msg || "We couldn't request your report. Please try again."
    }
  } catch (err: any) {
    const existing: RequestReportRes | undefined = err?.response?._data
    if (!existing?.duplicate) {
      errorMessage.value = formatErrorResponse(err)
    } else if (existing.state === 'ready_to_download') {
      readyReportId.value = existing.request_id ?? null
    } else {
      $toast.info(existing.msg)
    }
  } finally {
    loading.value = false
  }
})
</script>
