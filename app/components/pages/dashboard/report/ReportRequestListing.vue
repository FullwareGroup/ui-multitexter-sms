<template>
  <section>
    <h2 class="text-lg font-semibold">Your requests</h2>

    <UiErrorState v-if="error" class="mt-4" @try-again="fetchRequests()" />

    <div v-else-if="!requests" class="mt-4 space-y-3">
      <UiSkeleton v-for="n in 4" :key="n" class="h-12 w-full rounded-lg" />
    </div>

    <EmptyState
      v-else-if="!rows.length"
      class="mt-4"
      :icon="FileDownIcon"
      title="No report requests yet"
      description="Reports you request will show up here, ready to download once they've been prepared."
    />

    <div
      v-else
      :class="[
        'border-border mt-4 overflow-hidden rounded-lg border transition-opacity',
        loading && 'pointer-events-none opacity-60',
      ]"
    >
      <UiTable
        v-slot="{ row }"
        :headings="headings"
        :rows="rows"
        :per-page="perPage"
        :current-page="currentPage"
      >
        <td>
          <ReportRequestStatusBadge :status="row.request.status" />
          <span
            v-if="row.request.comment"
            class="text-muted-foreground mt-1 block w-60 text-xs whitespace-normal"
          >
            {{ row.request.comment }}
          </span>
        </td>
        <td>
          {{ row.period }}
          <span class="text-muted-foreground block max-w-64 truncate text-xs">
            {{ row.filters }}
          </span>
        </td>
        <td>{{ row.requestedOn }}</td>
        <td>{{ row.availableUntil }}</td>
        <td>
          <div class="flex justify-end gap-2">
            <UiButton
              v-if="row.request.can_update_to_latest"
              variant="outline"
              size="sm"
              radius="lg"
              @click="confirmUpdate(row.request)"
            >
              Update to latest
            </UiButton>
            <UiButton
              v-if="row.request.downloadable"
              size="sm"
              radius="lg"
              :loading="downloadingId === row.id"
              :disabled="downloadingId !== null"
              @click="download(row.id)"
            >
              Download
            </UiButton>
          </div>
        </td>
      </UiTable>

      <UiPagination
        v-if="totalPages > 1"
        :current-page="currentPage"
        :total-pages="totalPages"
        @previous="fetchRequests(currentPage - 1)"
        @next="fetchRequests(currentPage + 1)"
        @goto="fetchRequests"
      />
    </div>

    <UpdateReportModal
      v-model:open="updating"
      :request="selected"
      @updated="fetchRequests()"
    />
  </section>
</template>

<script setup lang="ts">
import { FileDownIcon } from '@lucide/vue'
import { apiClient } from '@/repository/api'
import type { ReportRequest } from '@/types/report'

const { $toast } = useNuxtApp()

const headings = ['Status', 'Report', 'Requested on', 'Available until', '']
const statusLabels: Record<number, string> = {
  1: 'Delivered',
  2: 'Sent',
  18: 'DeliveredPP',
}
const perPage = 20
const refreshInterval = 60_000

const requests = ref<ReportRequest[] | null>(null)
const loading = ref(false)
const error = ref(false)
const currentPage = ref(1)
const total = ref(0)
const selected = ref<ReportRequest | null>(null)
const updating = ref(false)
const downloadingId = ref<number | null>(null)

const totalPages = computed(() => Math.ceil(total.value / perPage))

const formatDate = (value: string | null) =>
  value ? useDateFormat(value, 'D MMM YYYY').value : '—'

const describeFilters = ({ filters }: ReportRequest) => {
  const recipients = splitRecipients(filters.mobile_number)
  return (
    [
      filters.sender,
      statusLabels[filters.dlr_status],
      recipients.length > 1 ? `${recipients.length} recipients` : recipients[0],
    ]
      .filter(Boolean)
      .join(', ') || 'All messages'
  )
}

const rows = computed(() =>
  (requests.value ?? []).map((request) => ({
    id: request.id,
    request,
    period: `${formatDate(request.filters.date_from)} – ${formatDate(request.filters.date_to)}`,
    filters: describeFilters(request),
    requestedOn: formatDate(request.created_at),
    availableUntil: formatDate(request.retain_file_until),
  })),
)

const fetchRequests = async (page = currentPage.value) => {
  try {
    loading.value = true
    error.value = false
    const { data } = await apiClient.report.fetchRequests(page, perPage)
    requests.value = data.requests.data
    total.value = data.summary.total
    currentPage.value = page
  } catch {
    error.value = true
  } finally {
    loading.value = false
  }
}

const download = async (id: number) => {
  try {
    downloadingId.value = id
    const file = await apiClient.report.downloadReport(id)
    saveFile(file, `delivery-report-${id}.csv`)
  } catch (err) {
    $toast.error(formatErrorResponse(err))
  } finally {
    downloadingId.value = null
  }
}

const confirmUpdate = (request: ReportRequest) => {
  selected.value = request
  updating.value = true
}

let timer: ReturnType<typeof setInterval> | undefined

onMounted(() => {
  fetchRequests()
  timer = setInterval(() => {
    const inProgress = requests.value?.some(({ status }) =>
      ['pending', 'processing'].includes(status),
    )
    if (inProgress && !loading.value) fetchRequests()
  }, refreshInterval)
})

onUnmounted(() => clearInterval(timer))

defineExpose({ fetchRequests })
</script>
