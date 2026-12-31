import type { HttpClient } from '../http'
import { apiRoutes } from '../api-routes'
import type {
  NotificationActionRes,
  NotificationFilter,
  NotificationListRes,
  UnreadCountRes,
} from '@/types/notification'

export const NotificationApi = (http: HttpClient) => ({
  fetchNotifications: (
    status: NotificationFilter,
    perPage: number,
    cursor?: string | null,
  ) =>
    http.get<NotificationListRes>(apiRoutes.notification.list, {
      params: {
        status,
        per_page: String(perPage),
        ...(cursor ? { cursor } : {}),
      },
    }),
  fetchUnreadCount: () =>
    http.get<UnreadCountRes>(apiRoutes.notification.unreadCount),
  markRead: (id: string) =>
    http.patch<NotificationActionRes>(apiRoutes.notification.read(id)),
  markUnread: (id: string) =>
    http.patch<NotificationActionRes>(apiRoutes.notification.unread(id)),
  markAllRead: () =>
    http.patch<NotificationActionRes>(apiRoutes.notification.readAll),
  deleteNotification: (id: string) =>
    http.delete<NotificationActionRes>(apiRoutes.notification.delete(id)),
  clearAll: () =>
    http.delete<NotificationActionRes>(apiRoutes.notification.clearAll),
})
