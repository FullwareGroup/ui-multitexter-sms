<template>
  <div class="mx-auto w-full py-4 sm:py-0 md:w-lg">
    <p class="text-2xl font-bold md:text-3xl">{{ titles[channel] }}</p>
    <p class="text-muted-foreground mt-1">
      <template v-if="codeSent">
        We sent a 6-digit code to
        <span class="text-foreground font-semibold break-all">
          {{ challenge.destination || fallbackDestination }}
        </span>
      </template>
      <template v-else>We couldn't text a code to your phone</template>
    </p>
    <div class="border-border bg-surface mt-6 rounded-lg border px-8 py-6">
      <form v-if="codeSent" novalidate @submit.prevent="verify(code)">
        <UiOtpInput
          ref="otp"
          v-model="code"
          :length="6"
          :separator="3"
          name="otp"
          aria-label="Verification code"
          :error="codeError || undefined"
          :hint="expiryHint"
          :disabled="expired"
          class="items-center"
          @complete="verify"
        />
        <p
          v-if="attemptsLeft"
          class="text-muted-foreground mt-2 text-center text-sm"
        >
          {{ attemptsLeft }} {{ attemptsLeft === 1 ? 'attempt' : 'attempts' }}
          left
        </p>

        <UiButton
          type="submit"
          raised
          block
          radius="md"
          :disabled="code.length < 6 || expired"
          :loading="verifying"
          class="mt-6"
        >
          Verify
        </UiButton>
      </form>

      <template v-else>
        <p class="text-sm">{{ notice }}</p>
        <UiButton
          raised
          block
          radius="md"
          :loading="sending"
          class="mt-6"
          @click="sendToEmail"
        >
          Send code to my email
        </UiButton>
      </template>

      <UiFormError v-if="errorMessage" :message="errorMessage" />

      <p
        v-if="codeSent && canResend"
        class="text-muted-foreground mt-4 text-center text-sm"
      >
        Didn't get a code?
        <span v-if="countdown > 0" class="font-semibold tabular-nums">
          Resend code in {{ formattedCountdown }}
        </span>
        <button
          v-else
          type="button"
          class="text-primary cursor-pointer font-semibold disabled:cursor-not-allowed disabled:opacity-50"
          :disabled="sending"
          @click="resend"
        >
          {{ channel === 'phone' ? 'Resend SMS code' : 'Resend code' }}
        </button>
      </p>

      <p
        v-if="codeSent && showEmailFallback"
        class="text-muted-foreground mt-4 text-center text-sm"
      >
        Didn't receive the code?
        <button
          type="button"
          class="text-primary cursor-pointer font-semibold disabled:cursor-not-allowed disabled:opacity-50"
          :disabled="sending"
          @click="sendToEmail"
        >
          Send OTP to your email
        </button>
      </p>

      <p class="mt-3 text-center text-sm">
        <NuxtLink
          to="/login"
          class="text-primary inline-flex items-center gap-1.5 font-semibold"
        >
          <ArrowLeft class="size-4" />
          Back to login
        </NuxtLink>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ArrowLeft } from '@lucide/vue'
import { apiClient } from '@/repository/api'
import type { ChallengeRes, OtpChallenge } from '@/types/auth'
import type { OtpChannel } from '@/composables/useOtpFlow'

const titles: Record<OtpChannel, string> = {
  phone: 'Verify your phone number',
  email: 'Verify your email address',
  login: "Confirm it's you",
}

const { $toast } = useNuxtApp()
const { persistSession } = useAuth()
const { flow, clearOtpFlow } = useOtpFlow()

const email = flow.value?.email ?? ''
const mobileNumber = flow.value?.mobileNumber ?? ''
const password = flow.value?.password ?? ''
const notice = flow.value?.notice ?? ''

const channel = ref<OtpChannel>(flow.value?.channel ?? 'login')
const challenge = ref<Partial<OtpChallenge>>(flow.value?.challenge ?? {})
const codeSent = ref(flow.value?.codeSent ?? true)

const code = ref('')
const codeError = ref('')
const errorMessage = ref('')
const attemptsLeft = ref<number | null>(null)
const expired = ref(false)
const verifying = ref(false)
const sending = ref(false)

const otpInput = useTemplateRef<{ focus: () => void }>('otp')

const now = ref(Date.now())
const resendAt = ref(now.value)
let timer: ReturnType<typeof setInterval> | undefined

const startCountdown = (seconds: number) => {
  clearInterval(timer)
  now.value = Date.now()
  resendAt.value = now.value + seconds * 1000
  if (seconds <= 0) return
  timer = setInterval(() => {
    now.value = Date.now()
    if (now.value >= resendAt.value) clearInterval(timer)
  }, 1000)
}

const countdown = computed(() =>
  Math.max(0, Math.ceil((resendAt.value - now.value) / 1000)),
)

const formattedCountdown = computed(() => {
  const minutes = String(Math.floor(countdown.value / 60)).padStart(2, '0')
  const seconds = String(countdown.value % 60).padStart(2, '0')
  return `${minutes}:${seconds}`
})

const fallbackDestination = computed(() =>
  channel.value === 'phone' ? 'your phone' : 'your email',
)

const expiryHint = computed(() => {
  const seconds = challenge.value.expires_in
  if (!seconds) return undefined
  const minutes = Math.ceil(seconds / 60)
  return `The code expires in ${minutes} ${minutes === 1 ? 'minute' : 'minutes'}.`
})

const canResend = computed(
  () => channel.value !== 'phone' || (challenge.value.remaining_sends ?? 1) > 0,
)

const showEmailFallback = computed(
  () =>
    channel.value === 'phone' &&
    (!!challenge.value.email_fallback || challenge.value.remaining_sends === 0),
)

const focusInput = () => nextTick(() => otpInput.value?.focus())

const applyChallenge = (data?: Partial<OtpChallenge>) => {
  if (!data) return
  challenge.value = { ...challenge.value, ...data }
  if (data.retry_after !== undefined) startCountdown(data.retry_after)
}

const onCodeSent = (response: ChallengeRes, next: OtpChannel) => {
  if (response.status !== 1) {
    if (next === channel.value) applyChallenge(response.data)
    errorMessage.value = response.msg
    return
  }
  channel.value = next
  applyChallenge(response.data)
  codeSent.value = true
  code.value = ''
  codeError.value = ''
  attemptsLeft.value = null
  expired.value = false
  $toast.success(response.msg)
  focusInput()
}

const verifyCode = (value: string) => {
  if (channel.value === 'phone') {
    return apiClient.auth.verifyPhone({
      mobile_number: mobileNumber,
      code: value,
    })
  }
  if (channel.value === 'email') {
    return apiClient.auth.verifyEmail({ email, code: value })
  }
  return apiClient.auth.verifyLogin({ email, code: value })
}

const verify = async (value: string) => {
  if (verifying.value || expired.value || value.length < 6) return
  try {
    verifying.value = true
    codeError.value = ''
    errorMessage.value = ''
    const response = await verifyCode(value)
    if (isAuthSuccess(response)) return await persistSession(response)

    codeError.value = response.msg
    attemptsLeft.value = response.data?.attempts_left ?? null
    expired.value = response.status === -1 || attemptsLeft.value === 0
    code.value = ''
    if (!expired.value) focusInput()
  } catch (err) {
    codeError.value = formatErrorResponse(err)
    code.value = ''
    focusInput()
  } finally {
    verifying.value = false
  }
}

const sendLoginCode = async () => {
  const response = await apiClient.auth.login({ email, password })
  if (isAuthSuccess(response)) return persistSession(response)
  onCodeSent(response, 'login')
}

const resend = async () => {
  try {
    sending.value = true
    errorMessage.value = ''
    if (channel.value === 'phone') {
      onCodeSent(await apiClient.auth.resendSms(mobileNumber), 'phone')
    } else if (channel.value === 'email') {
      onCodeSent(await apiClient.auth.sendEmailCode(email), 'email')
    } else {
      await sendLoginCode()
    }
  } catch (err) {
    errorMessage.value = formatErrorResponse(err)
  } finally {
    sending.value = false
  }
}

const sendToEmail = async () => {
  try {
    sending.value = true
    errorMessage.value = ''
    const response = await apiClient.auth.sendEmailCode(email)
    if (response.status === -2) {
      $toast.error(response.msg)
      return navigateTo('/login')
    }
    onCodeSent(response, 'email')
  } catch (err) {
    errorMessage.value = formatErrorResponse(err)
  } finally {
    sending.value = false
  }
}

watch(code, (value) => {
  if (value && !expired.value) codeError.value = ''
})

onMounted(() => {
  startCountdown(challenge.value.retry_after ?? 0)
  focusInput()
})

onBeforeUnmount(() => {
  clearInterval(timer)
  clearOtpFlow()
})
</script>
