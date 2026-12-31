<template>
  <section
    class="border-border bg-surface flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-6"
  >
    <div class="flex items-start gap-3">
      <span
        class="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-xl"
      >
        <MegaphoneIcon class="size-5" />
      </span>
      <div>
        <h2 class="font-semibold">Promotional messages</h2>
        <p class="text-muted-foreground mt-1 max-w-md text-sm">
          Choose whether Multitexter can send you offers and product news. You
          can change this at any time.
        </p>
      </div>
    </div>

    <UiSkeleton v-if="loading" class="h-5 w-9 rounded-full" />
    <UiButton
      v-else-if="error"
      variant="outline"
      radius="lg"
      size="sm"
      @click="fetchConsent"
    >
      Try again
    </UiButton>
    <UiSwitch
      v-else
      :model-value="promotional"
      name="promotionalConsent"
      aria-label="Receive promotional messages"
      :disabled="saving"
      @update:model-value="onToggle"
    />
  </section>
</template>

<script setup lang="ts">
import { MegaphoneIcon } from '@lucide/vue'
import { apiClient } from '@/repository/api'

const { $toast } = useNuxtApp()

const promotional = ref(false)
const loading = ref(true)
const error = ref(false)
const saving = ref(false)

const fetchConsent = async () => {
  try {
    loading.value = true
    error.value = false
    const { success } = await apiClient.profile.fetchProfile()
    promotional.value = !!success.promotional_consent
  } catch {
    error.value = true
  } finally {
    loading.value = false
  }
}

const onToggle = async (value: boolean) => {
  promotional.value = value
  try {
    saving.value = true
    const { success: profile } = await apiClient.profile.fetchProfile()
    const response = await apiClient.profile.updateProfile({
      firstname: profile.firstname,
      surname: profile.surname,
      othername: profile.othername,
      email: profile.email,
      altemail: profile.alternate_email,
      mobile_number: profile.mobilenumber,
      other_number: profile.other_number,
      gender: profile.gender,
      displayname: profile.displayname,
      country: profile.country,
      promotional_consent: value,
    })
    if (response.status === 1) {
      $toast.success(response.msg || 'Your profile has been updated.')
    } else {
      promotional.value = !value
      $toast.error(
        response.msg || "We couldn't save your choice. Please try again.",
      )
    }
  } catch (err) {
    promotional.value = !value
    $toast.error(formatErrorResponse(err))
  } finally {
    saving.value = false
  }
}

onMounted(fetchConsent)
</script>
