<template>
  <section
    class="border-border bg-surface flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-6"
  >
    <div class="flex items-start gap-3">
      <span
        class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-500"
      >
        <Trash2Icon class="size-5" />
      </span>
      <div>
        <h2 class="font-semibold">Account</h2>
        <p class="text-muted-foreground mt-1 max-w-md text-sm">
          Delete your account and all associated data.
        </p>
      </div>
    </div>
    <UiButton variant="danger" radius="lg" @click="deletingAccount = true">
      Delete account
    </UiButton>

    <DeleteAccountModal
      v-model:open="deletingAccount"
      @deleted="onAccountDeleted"
    />
    <DeletionScheduledModal
      v-model:open="deletionScheduled"
      :deletion-date="deletionDate"
      :balance-forfeited="balanceForfeited"
    />
  </section>
</template>

<script setup lang="ts">
import { Trash2Icon } from '@lucide/vue'

const deletingAccount = ref(false)
const deletionScheduled = ref(false)
const deletionDate = ref('')
const balanceForfeited = ref(0)

const onAccountDeleted = (date: string, forfeited: number) => {
  deletionDate.value = date
  balanceForfeited.value = forfeited
  deletionScheduled.value = true
}
</script>
