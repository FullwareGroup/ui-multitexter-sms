<template>
  <section>
    <UiErrorState v-if="error" @try-again="fetchSenderIds" />

    <div v-else-if="!senderIds" class="space-y-3">
      <UiSkeleton v-for="n in 4" :key="n" class="h-12 w-full rounded-lg" />
    </div>

    <EmptyState
      v-else-if="!senderIds.length"
      :icon="IdCardIcon"
      title="No sender IDs yet"
      description="Register one for your brand. Once it's approved, your messages can come from that name."
    >
      <template #actions>
        <UiButton radius="lg" @click="createSenderId">
          <template #leading>
            <PlusIcon class="size-4" />
          </template>
          Register sender ID
        </UiButton>
      </template>
    </EmptyState>

    <template v-else>
      <UiTabs
        v-model="activePhase"
        :items="tabs"
        variant="segmented"
        aria-label="Filter sender IDs by status"
      />

      <EmptyState
        v-if="!rows.length"
        :icon="IdCardIcon"
        :title="emptyPhase.title"
        :description="emptyPhase.description"
        class="mt-4"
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
          @row-click="onRowClick"
        >
          <td class="font-medium">
            {{ row.senderId.sender }}
            <span
              v-if="row.shared"
              class="bg-foreground/5 text-muted-foreground ml-1.5 rounded-md px-1.5 py-0.5 text-xs font-medium"
            >
              Shared
            </span>
          </td>
          <td>
            {{ row.senderId.company_name || '—' }}
            <span
              v-if="row.senderId.business_nature"
              class="text-muted-foreground block max-w-xs truncate text-xs"
            >
              {{ row.senderId.business_nature }}
            </span>
          </td>
          <td>
            <SenderIdStatusBadge
              :phase="row.senderId.current_status.phase"
              :label="row.senderId.current_status.label"
            />
            <span
              v-if="row.note"
              :title="row.note"
              class="text-muted-foreground mt-1 block max-w-56 truncate text-xs"
            >
              {{ row.note }}
            </span>
          </td>
          <td>
            <template v-if="row.submitted">
              {{ row.submitted.date }}
              <span class="text-muted-foreground block text-xs">
                {{ row.submitted.time }}
              </span>
            </template>
            <span v-else class="text-muted-foreground">—</span>
          </td>
          <td>
            <template v-if="row.updated">
              {{ row.updated.date }}
              <span class="text-muted-foreground block text-xs">
                {{ row.updated.time }}
              </span>
            </template>
            <span v-else class="text-muted-foreground">—</span>
          </td>
          <td class="w-16" @click.stop>
            <UiDropdownMenu
              v-if="row.actions.length"
              :items="row.actions"
              placement="end"
              @select="onSelect($event, row.senderId)"
            >
              <button
                type="button"
                :aria-label="`Actions for ${row.senderId.sender}`"
                class="border-border text-muted-foreground hover:bg-foreground/5 hover:text-foreground focus-visible:ring-primary/35 inline-flex size-8 cursor-pointer items-center justify-center rounded-lg border transition-colors outline-none focus-visible:ring-3"
              >
                <EllipsisIcon class="size-4" />
              </button>
            </UiDropdownMenu>
          </td>
        </UiTable>
      </div>
    </template>

    <SenderIdTimelineModal
      :id="timelineId"
      v-model:open="viewing"
      :sender="timelineSender"
      @resubmit="resubmit"
    />
    <SenderIdFormModal
      v-model:open="modifying"
      :sender-id="selected"
      @saved="fetchSenderIds"
      @view="viewExisting"
    />
    <DeleteSenderIdModal
      v-model:open="deleting"
      :sender-id="selected"
      @deleted="fetchSenderIds"
    />
  </section>
</template>

<script setup lang="ts">
import {
  EllipsisIcon,
  HistoryIcon,
  IdCardIcon,
  PencilIcon,
  PlusIcon,
  RotateCcwIcon,
  Trash2Icon,
} from '@lucide/vue'
import { apiClient } from '@/repository/api'
import type { SenderId, SenderIdPhase } from '@/types/sender-id'
import type {
  DropdownMenuAction,
  DropdownMenuItem,
} from '@/components/ui/UiDropdownMenu.vue'
import type { TabItem } from '@/components/ui/UiTabs.vue'

const headings = [
  'Sender ID',
  'Company',
  'Status',
  'Submitted',
  'Last updated',
  'Action',
]

const phases: {
  value: SenderIdPhase
  label: string
  title: string
  description: string
}[] = [
  {
    value: 'in_progress',
    label: 'In progress',
    title: 'Nothing in review',
    description: "Requests we're still checking show up here.",
  },
  {
    value: 'approved',
    label: 'Approved',
    title: 'No approved sender IDs yet',
    description: 'Once we approve a request, you can send with it.',
  },
  {
    value: 'rejected',
    label: 'Rejected',
    title: 'No rejected requests',
    description: "Requests we couldn't approve show up here, with the reason.",
  },
]

const { senderIds } = useSenderIds()
const loading = ref(false)
const error = ref(false)
const activePhase = ref<string>('all')

const selected = ref<SenderId | null>(null)
const modifying = ref(false)
const deleting = ref(false)
const viewing = ref(false)
const timelineId = ref<number | null>(null)

const isShared = (senderId: SenderId) => senderId.userid === 0

const timeOf = (date: string) => new Date(date).getTime() || 0

const when = (value: string | null) =>
  value
    ? {
        date: useDateFormat(value, 'Do MMM YYYY').value,
        time: useDateFormat(value, 'h:mm a').value,
      }
    : null

const noteOf = ({ current_status: status }: SenderId) => {
  if (status.phase === 'in_progress') return status.turnaround
  if (status.phase === 'rejected') return status.reason
  return null
}

const menuItems = (senderId: SenderId): DropdownMenuItem[] => {
  if (isShared(senderId)) return []
  const items: DropdownMenuItem[] = [
    { id: 'view', label: 'View timeline', icon: HistoryIcon },
  ]
  if (senderId.can_resubmit)
    items.push({ id: 'resubmit', label: 'Resubmit', icon: RotateCcwIcon })
  if (senderId.current_status.phase === 'in_progress')
    items.push({ id: 'edit', label: 'Edit', icon: PencilIcon })
  items.push(
    { type: 'divider' },
    { id: 'delete', label: 'Delete', icon: Trash2Icon, danger: true },
  )
  return items
}

const sorted = computed(() =>
  [...(senderIds.value ?? [])].sort(
    (a, b) => timeOf(b.date_registered) - timeOf(a.date_registered),
  ),
)

const countOf = (phase: SenderIdPhase) =>
  sorted.value.filter((senderId) => senderId.current_status.phase === phase)
    .length

const tabs = computed<TabItem[]>(() => [
  {
    value: 'all',
    label: 'All',
    badge: formatNumberWithComma(sorted.value.length),
  },
  ...phases.map(({ value, label }) => ({
    value,
    label,
    badge: formatNumberWithComma(countOf(value)),
  })),
])

const emptyPhase = computed(
  () =>
    phases.find(({ value }) => value === activePhase.value) ?? {
      title: 'No sender IDs yet',
      description: undefined,
    },
)

const rows = computed(() =>
  sorted.value
    .filter(
      (senderId) =>
        activePhase.value === 'all' ||
        senderId.current_status.phase === activePhase.value,
    )
    .map((senderId) => ({
      id: senderId.id,
      senderId,
      shared: isShared(senderId),
      note: noteOf(senderId),
      submitted: when(senderId.date_registered),
      updated: when(senderId.status_changed_at),
      actions: menuItems(senderId),
    })),
)

const timelineSender = computed(
  () => senderIds.value?.find(({ id }) => id === timelineId.value)?.sender,
)

const fetchSenderIds = async () => {
  try {
    loading.value = true
    error.value = false
    const response = await apiClient.senderId.fetchSenderIds()
    if (response.status === 1) senderIds.value = response.data ?? []
    else error.value = true
  } catch {
    error.value = true
  } finally {
    loading.value = false
  }
}

const createSenderId = () => {
  selected.value = null
  modifying.value = true
}

const viewTimeline = (id: number) => {
  timelineId.value = id
  viewing.value = true
}

const viewExisting = (id: number) => {
  modifying.value = false
  viewTimeline(id)
}

const resubmit = (id: number) => {
  const senderId = senderIds.value?.find((item) => item.id === id)
  if (!senderId) return
  selected.value = senderId
  viewing.value = false
  modifying.value = true
}

const onRowClick = ({ senderId }: { senderId: SenderId }) => {
  if (!isShared(senderId)) viewTimeline(senderId.id)
}

const onSelect = ({ id }: DropdownMenuAction, senderId: SenderId) => {
  if (id === 'view') return viewTimeline(senderId.id)
  selected.value = senderId
  if (id === 'resubmit' || id === 'edit') modifying.value = true
  else if (id === 'delete') deleting.value = true
}

onMounted(fetchSenderIds)

defineExpose({ createSenderId })
</script>
