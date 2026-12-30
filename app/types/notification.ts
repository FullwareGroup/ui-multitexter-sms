export type NotificationFilter = 'all' | 'unread' | 'read'

export interface AppNotification {
  id: string
  event: string
  title: string
  message: string
  severity: string
  details: Record<string, unknown> | null
  read_at: string | null
  created_at: string
}

export interface NotificationListRes {
  status: number
  msg?: string
  data: {
    data: AppNotification[]
    per_page: number
    next_cursor: string | null
    prev_cursor: string | null
  }
}

export interface UnreadCountRes {
  status: number
  msg?: string
  data: {
    unread_count: number
  }
}

export interface NotificationActionRes {
  status: number
  msg: string
}
