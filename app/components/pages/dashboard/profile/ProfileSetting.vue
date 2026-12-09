<template>
  <div class="space-y-6">
    <section class="border-border bg-surface rounded-2xl border p-6">
      <h2 class="font-semibold">Appearance</h2>
      <p class="text-muted-foreground mt-1 text-sm">
        Choose how Multitexter looks on this device.
      </p>

      <div class="mt-5">
        <div class="sr-only">Theme</div>
        <div class="grid gap-4 sm:grid-cols-3">
          <label
            v-for="theme in themes"
            :key="theme.value"
            class="border-border has-checked:border-primary has-checked:ring-primary/20 has-focus-visible:ring-primary/35 hover:not-has-checked:border-muted-foreground cursor-pointer rounded-xl border p-3 transition-[border-color,box-shadow] has-checked:ring-3 has-focus-visible:ring-3"
          >
            <input
              v-model="colorMode.preference"
              type="radio"
              name="theme"
              :value="theme.value"
              class="sr-only"
            />

            <span
              aria-hidden="true"
              :class="[
                'border-border block h-16 rounded-lg border',
                theme.preview,
              ]"
            />

            <span class="mt-3 flex items-center gap-2">
              <component
                :is="theme.icon"
                class="text-muted-foreground size-4 shrink-0"
              />
              <span class="text-sm font-medium">{{ theme.label }}</span>
              <CircleCheckIcon
                v-if="colorMode.preference === theme.value"
                class="text-primary ml-auto size-4 shrink-0"
              />
            </span>
            <span class="text-muted-foreground mt-0.5 block text-xs">
              {{ theme.description }}
            </span>
          </label>
        </div>
      </div>
    </section>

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
    </section>

    <section class="border-border bg-surface rounded-2xl border p-6">
      <div class="flex items-start gap-3">
        <span
          class="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-xl"
        >
          <CodeXmlIcon class="size-5" />
        </span>
        <div>
          <h2 class="font-semibold">API key</h2>
          <p class="text-muted-foreground mt-1 max-w-md text-sm">
            Use this key to send messages from your own apps through the
            Multitexter API. Keep it private, like a password.
          </p>
        </div>
      </div>

      <UiInput
        :model-value="apiKey"
        type="password"
        name="api-key"
        aria-label="Your API key"
        autocomplete="off"
        data-1p-ignore
        data-lpignore="true"
        readonly
        class="mt-5 max-w-xl"
      >
        <template #trailing>
          <button
            type="button"
            class="text-primary hover:text-primary/80 focus-visible:ring-primary/35 inline-flex cursor-pointer items-center gap-1.5 rounded-sm text-sm font-medium transition-colors outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50"
            :disabled="!apiKey"
            @click="copy(apiKey)"
          >
            <CheckIcon v-if="copied" class="size-4" />
            <CopyIcon v-else class="size-4" />
            <span>{{ copied ? 'Copied' : 'Copy' }}</span>
          </button>
        </template>
      </UiInput>
    </section>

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
    </section>

    <ChangePasswordModal v-model:open="changingPassword" />
    <DeleteAccountModal
      v-model:open="deletingAccount"
      @deleted="onAccountDeleted"
    />
    <DeletionScheduledModal
      v-model:open="deletionScheduled"
      :deletion-date="deletionDate"
      :balance-forfeited="balanceForfeited"
    />
  </div>
</template>

<script setup lang="ts">
import {
  CheckIcon,
  CircleCheckIcon,
  CodeXmlIcon,
  CopyIcon,
  KeyRoundIcon,
  MonitorIcon,
  MoonIcon,
  SunIcon,
  Trash2Icon,
} from '@lucide/vue'

const colorMode = useColorMode()
const { user } = storeToRefs(useUserStore())
const { copy, copied } = useClipboard({ copiedDuring: 2000, legacy: true })

const apiKey = computed(() => user.value?.api_token ?? '')

const changingPassword = ref(false)
const deletingAccount = ref(false)
const deletionScheduled = ref(false)
const deletionDate = ref('')
const balanceForfeited = ref(0)

const onAccountDeleted = (date: string, forfeited: number) => {
  deletionDate.value = date
  balanceForfeited.value = forfeited
  deletionScheduled.value = true
}

const themes = [
  {
    value: 'system',
    label: 'System',
    description: 'Match your device setting',
    icon: MonitorIcon,
    preview: 'bg-linear-to-br from-[#ebe5d9] from-50% to-[#1e1e1c] to-50%',
  },
  {
    value: 'light',
    label: 'Light',
    description: 'Always use light mode',
    icon: SunIcon,
    preview: 'bg-[#ebe5d9]',
  },
  {
    value: 'dark',
    label: 'Dark',
    description: 'Always use dark mode',
    icon: MoonIcon,
    preview: 'bg-[#1e1e1c]',
  },
]
</script>
