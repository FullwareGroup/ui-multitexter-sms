<template>
  <section>
    <div class="flex flex-wrap items-center justify-between gap-3">
      <UiTabs
        v-model="filter"
        :items="tabs"
        variant="segmented"
        aria-label="Filter notifications"
      />
      <div class="flex flex-wrap gap-2">
        <UiButton
          variant="outline"
          radius="lg"
          :disabled="!unreadCount"
          @click="onMarkAllRead"
        >
          Mark all as read
        </UiButton>
        <UiButton variant="outline" radius="lg" @click="clearing = true">
          Clear all
        </UiButton>
      </div>
    </div>

    <div class="mt-4">
      <UiErrorState v-if="error" @try-again="fetchNotifications" />

      <div v-else-if="!notifications" class="space-y-3">
        <UiSkeleton v-for="n in 4" :key="n" class="h-20 w-full rounded-xl" />
      </div>

      <EmptyState
        v-else-if="!notifications.length"
        :icon="BellIcon"
        :title="
          filter === 'unread' ? 'You\'re all caught up' : 'No notifications'
        "
        description="We'll let you know here when something changes on your account."
      />

      <template v-else>
        <ul class="border-border divide-border divide-y rounded-xl border">
          <li
            v-for="notification in notifications"
            :key="notification.id"
            :class="[
              'flex items-start gap-3 px-4 py-4',
              !notification.read_at && 'bg-primary/5',
            ]"
          >
            <NotificationIcon :severity="notification.severity" />
            <div class="min-w-0 flex-1">
              <p
                :class="[
                  'flex items-center gap-2 text-sm',
                  notification.read_at ? 'font-medium' : 'font-semibold',
                ]"
              >
                {{ notification.title }}
                <span
                  v-if="!notification.read_at"
                  class="bg-primary size-2 shrink-0 rounded-full"
                />
              </p>
              <p
                class="text-muted-foreground mt-0.5 text-sm whitespace-pre-line"
              >
                {{ notification.message }}
              </p>
              <div
                v-if="detailsOf(notification).length"
                class="bg-foreground/5 mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 rounded-lg p-3 text-sm"
              >
                <template
                  v-for="detail in detailsOf(notification)"
                  :key="detail.label"
                >
                  <div class="text-muted-foreground">{{ detail.label }}</div>
                  <div class="min-w-0 wrap-break-word">{{ detail.value }}</div>
                </template>
              </div>
              <p class="text-muted-foreground mt-1.5 text-xs">
                {{ formatDate(notification.created_at) }}
              </p>
            </div>
            <UiDropdownMenu
              :items="menuItems(notification)"
              placement="end"
              @select="onSelect($event, notification)"
            >
              <button
                type="button"
                aria-label="Notification actions"
                class="border-border text-muted-foreground hover:bg-foreground/5 hover:text-foreground focus-visible:ring-primary/35 inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border transition-colors outline-none focus-visible:ring-3"
              >
                <EllipsisIcon class="size-4" />
              </button>
            </UiDropdownMenu>
          </li>
        </ul>

        <div v-if="nextCursor" class="mt-4 flex justify-center">
          <UiButton
            variant="outline"
            radius="lg"
            :loading="loadingMore"
            @click="loadMore"
          >
            Load more
          </UiButton>
        </div>
      </template>
    </div>

    <ClearNotificationsModal v-model:open="clearing" @cleared="onCleared" />
  </section>
</template>

<script setup lang="ts">
import {
  BellIcon,
  EllipsisIcon,
  MailIcon,
  MailOpenIcon,
  Trash2Icon,
} from '@lucide/vue'
import { apiClient } from '@/repository/api'
import type { AppNotification, NotificationFilter } from '@/types/notification'
import type {
  DropdownMenuAction,
  DropdownMenuItem,
} from '@/components/ui/UiDropdownMenu.vue'
import type { TabItem } from '@/components/ui/UiTabs.vue'

const PER_PAGE = 20

const { $toast } = useNuxtApp()
const { unreadCount, fetchUnreadCount, markAllRead } = useNotifications()

const filter = ref<string>('all')
const notifications = ref<AppNotification[] | null>(null)
const nextCursor = ref<string | null>(null)
const error = ref(false)
const loadingMore = ref(false)
const clearing = ref(false)

const tabs = computed<TabItem[]>(() => [
  { value: 'all', label: 'All' },
  { value: 'unread', label: 'Unread', badge: unreadCount.value || undefined },
  { value: 'read', label: 'Read' },
])

const formatDate = (date: string) =>
  useDateFormat(date, 'D MMM YYYY, h:mm A').value

const detailsOf = ({ details }: AppNotification) =>
  Object.entries(details ?? {})
    .filter(
      ([, value]) =>
        value !== null && value !== '' && typeof value !== 'object',
    )
    .map(([key, value]) => ({
      label: key.charAt(0).toUpperCase() + key.slice(1).replace(/_/g, ' '),
      value: String(value),
    }))

const menuItems = (notification: AppNotification): DropdownMenuItem[] => [
  notification.read_at
    ? { id: 'unread', label: 'Mark as unread', icon: MailIcon }
    : { id: 'read', label: 'Mark as read', icon: MailOpenIcon },
  { type: 'divider' },
  { id: 'delete', label: 'Delete', icon: Trash2Icon, danger: true },
]

const fetchNotifications = async () => {
  try {
    error.value = false
    notifications.value = null
    const response = await apiClient.notification.fetchNotifications(
      filter.value as NotificationFilter,
      PER_PAGE,
    )
    if (response.status === 1) {
      notifications.value = response.data?.data ?? []
      nextCursor.value = response.data?.next_cursor ?? null
    } else {
      error.value = true
    }
  } catch {
    error.value = true
  }
}

const loadMore = async () => {
  try {
    loadingMore.value = true
    const response = await apiClient.notification.fetchNotifications(
      filter.value as NotificationFilter,
      PER_PAGE,
      nextCursor.value,
    )
    if (response.status === 1) {
      notifications.value = [
        ...(notifications.value ?? []),
        ...(response.data?.data ?? []),
      ]
      nextCursor.value = response.data?.next_cursor ?? null
    } else {
      $toast.error(response.msg || "We couldn't load more notifications.")
    }
  } catch (err) {
    $toast.error(formatErrorResponse(err))
  } finally {
    loadingMore.value = false
  }
}

const actions = {
  read: apiClient.notification.markRead,
  unread: apiClient.notification.markUnread,
  delete: apiClient.notification.deleteNotification,
}

const onSelect = async (
  { id }: DropdownMenuAction,
  notification: AppNotification,
) => {
  try {
    const response = await actions[id as keyof typeof actions](notification.id)
    if (response.status !== 1) {
      $toast.error(response.msg || 'Something went wrong. Please try again.')
      return
    }
    if (id === 'delete') {
      notifications.value =
        notifications.value?.filter(({ id }) => id !== notification.id) ?? null
    } else {
      notification.read_at = id === 'read' ? new Date().toISOString() : null
    }
    fetchUnreadCount()
  } catch (err) {
    $toast.error(formatErrorResponse(err))
  }
}

const onMarkAllRead = async () => {
  if (await markAllRead()) fetchNotifications()
}

const onCleared = () => {
  notifications.value = []
  nextCursor.value = null
  unreadCount.value = 0
}

watch(filter, fetchNotifications)

onMounted(fetchNotifications)
</script>
