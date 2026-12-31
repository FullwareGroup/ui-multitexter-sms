<template>
  <section
    class="border-border bg-surface flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-6"
  >
    <div class="flex items-start gap-3">
      <span
        class="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-xl"
      >
        <KeyRoundIcon class="size-5" />
      </span>
      <div>
        <h2 class="font-semibold">Password</h2>
        <p class="text-muted-foreground mt-1 max-w-md text-sm">
          Change the password you use to log in. You'll need your current
          password to do this.
        </p>
      </div>
    </div>
    <UiButton variant="outline" radius="lg" @click="changingPassword = true">
      Change password
    </UiButton>

    <ChangePasswordModal v-model:open="changingPassword" />
  </section>
</template>

<script setup lang="ts">
import { KeyRoundIcon } from '@lucide/vue'

const changingPassword = ref(false)
</script>
