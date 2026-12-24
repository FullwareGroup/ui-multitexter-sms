<template>
  <div class="py-6">
    <div class="dashboard-wrapper">
      <h1 class="text-2xl font-bold tracking-tight">Account verification</h1>
      <p class="text-muted-foreground mt-1 max-w-xl text-sm">
        If your account has been suspended, send us your identity documents to
        restore it. A reviewer checks every submission, and we'll email you when
        your account status changes.
      </p>

      <div class="mt-6 max-w-2xl space-y-6">
        <UiErrorState v-if="error && !kyc" @try-again="fetchStatus" />

        <template v-else-if="!kyc">
          <UiSkeleton class="h-32 w-full rounded-2xl" />
          <UiSkeleton class="h-96 w-full rounded-2xl" />
        </template>

        <template v-else>
          <KycStatusCard
            :status="kyc.account_status"
            :message="message"
            :submission="kyc.submission"
          />
          <KycForm
            v-if="formMode"
            :key="formMode"
            :mode="formMode"
            :submission="formMode === 'edit' ? kyc.submission : null"
            :proof-types="kyc.accepted_proof_types"
            @saved="fetchStatus"
            @stale="onStale"
          />
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { apiClient } from '@/repository/api'
import type { KycStatus } from '@/types/kyc'

const { $toast } = useNuxtApp()
const { user } = storeToRefs(useUserStore())
const { validateSession } = useAuth()

const kyc = ref<KycStatus | null>(null)
const message = ref('')
const error = ref(false)

const formMode = computed(() => {
  if (kyc.value?.can_edit) return 'edit'
  if (kyc.value?.can_submit) return 'submit'
  return null
})

const syncSession = (data: KycStatus) => {
  if (!user.value) return
  if (
    user.value.suspended !== data.suspended ||
    user.value.kyc_status !== data.kyc_status
  )
    validateSession()
}

const fetchStatus = async () => {
  try {
    error.value = false
    const response = await apiClient.kyc.fetchStatus()
    if (response.status === 1 && response.data) {
      kyc.value = response.data
      message.value = response.msg
      syncSession(response.data)
    } else {
      error.value = true
    }
  } catch {
    error.value = true
  }
}

const onStale = async (msg: string) => {
  const before = formMode.value
  await fetchStatus()
  if (formMode.value !== before) $toast.error(msg)
}

// Document links expire after an hour
let timer: ReturnType<typeof setInterval> | undefined

onMounted(() => {
  fetchStatus()
  timer = setInterval(fetchStatus, 50 * 60_000)
})

onBeforeUnmount(() => clearInterval(timer))

definePageMeta({
  layout: 'dashboard',
  middleware: 'auth',
})

useHead({
  title: 'KYC',
})
</script>
