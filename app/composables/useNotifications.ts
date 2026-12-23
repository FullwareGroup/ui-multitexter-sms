import { apiClient } from '@/repository/api'

export default function useNotifications() {
  const { $toast } = useNuxtApp()
  const unreadCount = useState('notifications-unread', () => 0)

  const fetchUnreadCount = async () => {
    try {
      const response = await apiClient.notification.fetchUnreadCount()
      if (response.status === 1)
        unreadCount.value = response.data?.unread_count ?? 0
    } catch {
      //
    }
  }

  const markAllRead = async () => {
    try {
      const response = await apiClient.notification.markAllRead()
      if (response.status === 1) {
        unreadCount.value = 0
        return true
      }
      $toast.error(
        response.msg || "We couldn't mark your notifications as read.",
      )
    } catch (err) {
      $toast.error(formatErrorResponse(err))
    }
    return false
  }

  return { unreadCount, fetchUnreadCount, markAllRead }
}
