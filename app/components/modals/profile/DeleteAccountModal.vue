<template>
  <UiModal
    v-model:open="open"
    size="sm"
    description="Your account will be scheduled for deletion. Once it's deleted, your phonebook, sender IDs, message history and scheduled messages go with it."
    :close-on-backdrop="!loading"
    :close-on-esc="!loading"
  >
    <template #header>
      <span
        class="flex size-10 items-center justify-center rounded-full bg-red-500/10 text-red-600 dark:text-red-400"
      >
        <TriangleAlertIcon class="size-5" />
      </span>
      <h2 class="mt-4 text-lg leading-snug font-semibold">
        Delete your account?
      </h2>
    </template>

    <div class="space-y-4">
      <div
        v-if="balance > 0"
        class="flex gap-3 rounded-xl border border-amber-500/20 bg-amber-500/10 p-4"
      >
        <CoinsIcon
          class="mt-0.5 size-4 shrink-0 text-amber-700 dark:text-amber-400"
        />
        <p>
          Your account and data will be permanently deleted after 21 days, you
          still have {{ formatNumberWithComma(balance) }}
          {{ balance === 1 ? 'unit' : 'units' }}. They'll be lost with your
          account.
        </p>
      </div>

      <form :id="formId" novalidate @submit.prevent="onDelete">
        <UiInput
          v-model="password"
          type="password"
          name="password"
          label="Enter your password to confirm"
          autocomplete="current-password"
          :disabled="loading"
        />
      </form>

      <UiFormError v-if="errorMessage" :message="errorMessage" />
    </div>

    <template #footer="{ close }">
      <UiButton
        variant="outline"
        radius="lg"
        :disabled="loading"
        @click="close"
      >
        Cancel
      </UiButton>
      <UiButton
        type="submit"
        :form="formId"
        variant="danger"
        radius="lg"
        :loading="loading"
        :disabled="!password"
      >
        Delete account
      </UiButton>
    </template>
  </UiModal>
</template>

<script setup lang="ts">
import { CoinsIcon, TriangleAlertIcon } from '@lucide/vue'
import { apiClient } from '@/repository/api'

const open = defineModel<boolean>('open', { default: false })

const emit = defineEmits<{
  deleted: [deletionDate: string, balanceForfeited: number]
}>()

const { userDetail } = storeToRefs(useUserStore())

const formId = useId()
const password = ref('')
const loading = ref(false)
const errorMessage = ref('')

const balance = computed(() => parseNumber(userDetail.value?.balance ?? 0))

watch(open, (isOpen) => {
  if (!isOpen) return
  password.value = ''
  errorMessage.value = ''
})

const onDelete = async () => {
  if (!password.value || loading.value) return
  try {
    loading.value = true
    errorMessage.value = ''
    const response = await apiClient.user.deleteAccount({
      password: password.value,
    })
    if (response.status === 1) {
      emit(
        'deleted',
        response.deletion_date,
        parseNumber(response.balance_forfeited ?? 0),
      )
      open.value = false
    } else {
      errorMessage.value =
        response.msg || "We couldn't delete your account. Please try again."
    }
  } catch (err) {
    errorMessage.value = formatErrorResponse(err)
  } finally {
    loading.value = false
  }
}
</script>
