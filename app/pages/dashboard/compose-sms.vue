<template>
  <div class="py-6">
    <div class="dashboard-wrapper">
      <h1 class="text-2xl font-bold tracking-tight">Compose SMS</h1>
      <p class="text-muted-foreground mt-1 max-w-xl text-sm">
        Write your message, add numbers or pick your contact lists, then send it
        now or schedule it for later.
      </p>

      <div class="mt-6 max-w-2xl space-y-6 xl:max-w-264">
        <ComposeSuspendedNotice v-if="user?.suspended" />
        <ComposeVerifyNotice
          v-if="userDetail && userDetail.activated !== 1"
          :email="userDetail.email"
        />
        <ComposeLowUnitNotice />

        <div class="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_22rem]">
          <ComposeForm v-model:list-ids="listIds" />
          <ComposeContactList v-model="listIds" class="xl:sticky xl:top-24" />
        </div>
      </div>
    </div>

    <VerifyAccountModal v-model:open="verifyPrompt" />
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const { $toast } = useNuxtApp()
const { user, userDetail } = storeToRefs(useUserStore())

const justPaid = useJustPaid()

const listIds = ref<number[]>([])
const verifyPrompt = ref(false)

onMounted(() => {
  if (route.query.activated === '0') {
    navigateTo(
      { query: { ...route.query, activated: undefined } },
      { replace: true },
    )
    $toast.error(
      'Your verification code has expired. Use "Send verification link" to get a new one.',
    )
  }

  if (justPaid.value && userDetail.value && userDetail.value.activated !== 1) {
    verifyPrompt.value = true
  }
  justPaid.value = false
})

definePageMeta({
  layout: 'dashboard',
  middleware: 'auth',
})

useHead({
  title: 'Compose SMS',
})
</script>
