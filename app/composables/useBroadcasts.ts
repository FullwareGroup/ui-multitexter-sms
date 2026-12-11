import {
  InfoIcon,
  MegaphoneIcon,
  SparklesIcon,
  TagIcon,
  TriangleAlertIcon,
  WrenchIcon,
} from '@lucide/vue'
import { apiClient } from '@/repository/api'
import type { Broadcast, BroadcastCategory } from '@/types/broadcast'

type FeedState = { v?: string; n?: number }
type Dismissed = Record<string, number>

const STATE_COOKIE = 'mt_bc'
const LIST_KEY = 'mt_bc_list'
const DAY = 86400
const FALLBACK_COLOR = '#f59e0b'

const icons: Record<BroadcastCategory, typeof InfoIcon> = {
  info: InfoIcon,
  maintenance: WrenchIcon,
  promotion: TagIcon,
  feature: SparklesIcon,
  warning: TriangleAlertIcon,
}

export const broadcastIcon = (category: BroadcastCategory | null) =>
  (category && icons[category]) || MegaphoneIcon

export const broadcastColor = (color: string) =>
  /^#[0-9a-f]{6}$/i.test(color) ? color : FALLBACK_COLOR

const nowInSeconds = () => Math.floor(Date.now() / 1000)

const readJsonCookie = <T>(name: string): T | null => {
  const hit = document.cookie
    .split('; ')
    .find((c) => c.startsWith(`${name}=`))
  try {
    return hit
      ? JSON.parse(decodeURIComponent(hit.slice(name.length + 1)))
      : null
  } catch {
    return null
  }
}

const writeJsonCookie = (name: string, value: unknown, maxAge: number) => {
  document.cookie = `${name}=${encodeURIComponent(JSON.stringify(value))}; Max-Age=${maxAge}; Path=/; SameSite=Lax; Secure`
}

const readStoredList = (): Broadcast[] | null => {
  try {
    return JSON.parse(localStorage.getItem(LIST_KEY) ?? 'null')
  } catch {
    return null
  }
}

/** Call after login and logout. Dismissals are kept. */
export const clearBroadcastCache = () => {
  if (!import.meta.client) return
  document.cookie = `${STATE_COOKIE}=; Max-Age=0; Path=/`
  localStorage.removeItem(LIST_KEY)
}

export default function useBroadcasts() {
  const { user } = storeToRefs(useUserStore())

  const dismissKey = () => `mt_bc_d_${user.value?.id ?? 'guest'}`

  const visibleBroadcasts = (list: Broadcast[], now: number) => {
    const dismissed = readJsonCookie<Dismissed>(dismissKey()) ?? {}
    return list.filter((b) => {
      if (b.ends_at && Date.parse(b.ends_at) / 1000 <= now) return false
      const until = dismissed[b.id]
      if (until === undefined) return true
      return until !== 0 && until <= now
    })
  }

  const loadBroadcasts = async () => {
    const now = nowInSeconds()
    const state = readJsonCookie<FeedState>(STATE_COOKIE) ?? {}
    let list = readStoredList()

    if (!list || !state.n || now >= state.n) {
      try {
        const res = await apiClient.broadcast.fetchBroadcastForLoggedInUsers(
          list && state.v ? state.v : undefined,
        )
        // A rate limit comes back as HTTP 200 with status -2.
        if (res.status !== 1) throw new Error(res.msg)
        if (res.data.changed) {
          list = res.data.broadcasts ?? []
          localStorage.setItem(LIST_KEY, JSON.stringify(list))
        }
        const jitter = Math.floor(Math.random() * 60)
        writeJsonCookie(
          STATE_COOKIE,
          { v: res.data.version, n: now + res.data.refresh_after + jitter },
          DAY,
        )
      } catch {
        writeJsonCookie(STATE_COOKIE, { ...state, n: now + 300 }, DAY)
      }
    }

    return visibleBroadcasts(list ?? [], now)
  }

  const dismissBroadcast = (b: Broadcast) => {
    if (!b.closeable) return
    const now = nowInSeconds()
    const until = b.dismiss_minutes ? now + b.dismiss_minutes * 60 : 0
    const dismissed = readJsonCookie<Dismissed>(dismissKey()) ?? {}
    dismissed[b.id] = until
    const stillHidden = Object.fromEntries(
      Object.entries(dismissed).filter(([, t]) => t === 0 || t > now),
    )
    writeJsonCookie(dismissKey(), stillHidden, 365 * DAY)

    // Re-check the feed when a timed dismiss runs out: the admin may have paused it.
    if (until) {
      const state = readJsonCookie<FeedState>(STATE_COOKIE) ?? {}
      if (!state.n || until < state.n) {
        writeJsonCookie(STATE_COOKIE, { ...state, n: until }, DAY)
      }
    }
  }

  return { loadBroadcasts, dismissBroadcast }
}
