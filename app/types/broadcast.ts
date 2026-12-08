export type BroadcastCategory =
  | 'info'
  | 'maintenance'
  | 'promotion'
  | 'feature'
  | 'warning'

export interface Broadcast {
  id: number
  type: 'banner' | 'modal'
  title: string
  message: string
  category: BroadcastCategory | null
  color: string
  closeable: boolean
  dismiss_minutes: number | null
  display_order: number
  starts_at: string | null
  ends_at: string | null
}

export interface BroadcastRes {
  status: number
  msg: string
  data: {
    changed: boolean
    version: string
    next_check_at: string
    refresh_after: number
    broadcasts?: Broadcast[]
  }
}
