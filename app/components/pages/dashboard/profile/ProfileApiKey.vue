<template>
  <section class="border-border bg-surface rounded-2xl border p-6">
    <div class="flex flex-wrap items-center justify-between gap-4">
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
      <UiButton variant="outline" radius="lg" @click="rotating = true">
        Rotate key
      </UiButton>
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

    <RotateApiKeyModal v-model:open="rotating" />
  </section>
</template>

<script setup lang="ts">
import { CheckIcon, CodeXmlIcon, CopyIcon } from '@lucide/vue'

const { user } = storeToRefs(useUserStore())

const { copy, copied } = useClipboard({ copiedDuring: 2000, legacy: true })

const rotating = ref(false)

const apiKey = computed(() => user.value?.api_token ?? '')
</script>
