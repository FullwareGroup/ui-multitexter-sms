<template>
  <section class="border-border bg-surface rounded-2xl border p-6">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div class="flex items-start gap-3">
        <span
          class="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-xl"
        >
          <MonitorSmartphoneIcon class="size-5" />
        </span>
        <div>
          <h2 class="font-semibold">Active sessions</h2>
          <p class="text-muted-foreground mt-1 max-w-md text-sm">
            Devices that are logged in to your account. Sign out of any you
            don't recognise.
          </p>
        </div>
      </div>
      <UiButton
        variant="danger"
        radius="lg"
        :disabled="loading || !sessions.length"
        @click="signingOutAll = true"
      >
        Sign out everywhere
      </UiButton>
    </div>

    <div class="mt-5">
      <div v-if="loading" class="space-y-3">
        <UiSkeleton v-for="n in 2" :key="n" class="h-16 w-full rounded-xl" />
      </div>

      <UiErrorState v-else-if="error" @try-again="fetchSessions" />

      <EmptyState
        v-else-if="!sessions.length"
        :icon="MonitorSmartphoneIcon"
        title="No active sessions"
        description="Devices you log in on will show up here."
      />

      <ul v-else class="border-border divide-border divide-y rounded-xl border">
        <li
          v-for="session in sessions"
          :key="session.id"
          class="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
        >
          <div class="min-w-0">
            <p class="flex flex-wrap items-center gap-2 text-sm font-medium">
              <span class="break-all">{{
                session.name || 'Unknown device'
              }}</span>
              <span
                v-if="session.current"
                class="bg-primary/10 text-primary inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold"
              >
                This device
              </span>
            </p>
            <p class="text-muted-foreground mt-0.5 text-xs">
              <template v-if="session.last_used_at">
                Last active {{ formatDate(session.last_used_at) }}
              </template>
              <template v-if="session.last_used_at && session.expires_at">
                ·
              </template>
              <template v-if="session.expires_at">
                Expires {{ formatDate(session.expires_at) }}
              </template>
            </p>
          </div>
          <UiButton
            variant="ghost"
            size="sm"
            radius="lg"
            :loading="revokingId === session.id"
            :disabled="revokingId !== null"
            @click="revoke(session)"
          >
            Revoke
          </UiButton>
        </li>
      </ul>
    </div>

    <SignOutEverywhereModal v-model:open="signingOutAll" />
  </section>
</template>

<script setup lang="ts">
import { MonitorSmartphoneIcon } from '@lucide/vue'
import { apiClient } from '@/repository/api'
import type { ActiveSession } from '@/types/auth'

const { $toast } = useNuxtApp()

const sessions = ref<ActiveSession[]>([])
const loading = ref(true)
const error = ref(false)
const revokingId = ref<number | null>(null)
const signingOutAll = ref(false)

const formatDate = (date: string) =>
  useDateFormat(date, 'D MMM YYYY, h:mm A').value

const fetchSessions = async () => {
  try {
    loading.value = true
    error.value = false
    const response = await apiClient.auth.sessions()
    sessions.value = [...(response.data ?? [])].sort(
      (a, b) => Number(b.current) - Number(a.current),
    )
  } catch {
    error.value = true
  } finally {
    loading.value = false
  }
}

const revoke = async (session: ActiveSession) => {
  if (session.current) return navigateTo('/logout')
  try {
    revokingId.value = session.id
    const response = await apiClient.auth.revokeSession(session.id)
    if (response.status === 1) {
      sessions.value = sessions.value.filter(({ id }) => id !== session.id)
      $toast.success(response.msg || 'That device has been signed out.')
    } else {
      $toast.error(
        response.msg || "We couldn't sign out that device. Please try again.",
      )
    }
  } catch (err) {
    $toast.error(formatErrorResponse(err))
  } finally {
    revokingId.value = null
  }
}

onMounted(fetchSessions)
</script>
