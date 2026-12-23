<template>
  <div ref="root" @keydown.esc="open = false">
    <button
      type="button"
      class="hover:bg-grey dark:hover:bg-grey/5 relative flex size-8 cursor-pointer items-center justify-center rounded-lg transition-colors ease-in"
      :aria-label="
        unreadCount ? `Notifications, ${unreadCount} unread` : 'Notifications'
      "
      :aria-expanded="open"
      @click="toggle"
    >
      <BellIcon :size="18" />
      <span
        v-if="unreadCount"
        class="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] leading-none font-bold text-white"
      >
        {{ unreadCount > 99 ? '99+' : unreadCount }}
      </span>
    </button>

    <div
      v-if="open"
      class="border-border bg-surface text-foreground absolute top-full right-0 mt-2 w-full overflow-hidden rounded-xl border shadow-lg sm:w-96"
    >
      <div
        class="border-border flex items-center justify-between gap-3 border-b px-4 py-3"
      >
        <p class="font-semibold">Notifications</p>
        <button
          v-if="unreadCount"
          type="button"
          class="text-primary hover:text-primary/80 cursor-pointer text-sm font-medium transition-colors"
          @click="onMarkAllRead"
        >
          Mark all as read
        </button>
      </div>

      <div class="max-h-96 overflow-y-auto overscroll-contain">
        <UiErrorState
          v-if="error"
          class="m-3 py-10!"
          @try-again="fetchLatest"
        />

        <div v-else-if="!notifications" class="space-y-3 p-4">
          <UiSkeleton v-for="n in 3" :key="n" class="h-14 w-full rounded-lg" />
        </div>

        <EmptyState
          v-else-if="!notifications.length"
          :icon="BellIcon"
          title="You're all caught up"
          description="We'll let you know here when something changes on your account."
          class="m-3 py-10!"
        />

        <ul v-else class="divide-border divide-y">
          <li v-for="notification in notifications" :key="notification.id">
            <button
              type="button"
              class="hover:bg-background flex w-full cursor-pointer gap-3 px-4 py-3 text-left transition-colors"
              @click="markRead(notification)"
            >
              <NotificationIcon :severity="notification.severity" />
              <span class="min-w-0 flex-1">
                <span
                  :class="[
                    'block text-sm',
                    notification.read_at ? 'font-medium' : 'font-semibold',
                  ]"
                >
                  {{ notification.title }}
                </span>
                <span class="text-muted-foreground mt-0.5 line-clamp-2 text-sm">
                  {{ notification.message }}
                </span>
                <span class="text-muted-foreground mt-1 block text-xs">
                  {{ formatDate(notification.created_at) }}
                </span>
              </span>
              <span
                v-if="!notification.read_at"
                class="bg-primary mt-1.5 size-2 shrink-0 rounded-full"
              />
            </button>
          </li>
        </ul>
      </div>

      <NuxtLink
        to="/dashboard/notifications"
        class="border-border text-primary hover:bg-background block border-t px-4 py-3 text-center text-sm font-medium transition-colors"
        @click="open = false"
      >
        View all notifications
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { BellIcon } from '@lucide/vue'
import { apiClient } from '@/repository/api'
import type { AppNotification } from '@/types/notification'

const route = useRoute()
const { $toast } = useNuxtApp()
const { unreadCount, fetchUnreadCount, markAllRead } = useNotifications()

const root = useTemplateRef<HTMLDivElement>('root')
const open = ref(false)
const notifications = ref<AppNotification[] | null>(null)
const error = ref(false)

const formatDate = (date: string) =>
  useDateFormat(date, 'D MMM YYYY, h:mm A').value

const fetchLatest = async () => {
  try {
    error.value = false
    const response = await apiClient.notification.fetchNotifications('all', 5)
    if (response.status === 1) notifications.value = response.data?.data ?? []
    else error.value = true
  } catch {
    error.value = true
  }
}

const toggle = () => {
  open.value = !open.value
  if (open.value) fetchLatest()
}

const markRead = async (notification: AppNotification) => {
  if (notification.read_at) return
  try {
    const response = await apiClient.notification.markRead(notification.id)
    if (response.status === 1) {
      notification.read_at = new Date().toISOString()
      fetchUnreadCount()
    } else {
      $toast.error(response.msg || "We couldn't mark that as read.")
    }
  } catch (err) {
    $toast.error(formatErrorResponse(err))
  }
}

const onMarkAllRead = async () => {
  if (await markAllRead()) fetchLatest()
}

onClickOutside(root, () => (open.value = false))

watch(
  () => route.path,
  () => (open.value = false),
)

let timer: ReturnType<typeof setInterval> | undefined

onMounted(() => {
  fetchUnreadCount()
  timer = setInterval(() => {
    if (!document.hidden) fetchUnreadCount()
  }, 60_000)
})

onBeforeUnmount(() => clearInterval(timer))
</script>
