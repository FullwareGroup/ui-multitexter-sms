<template>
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
</template>

<script setup lang="ts">
import { CircleCheckIcon, MonitorIcon, MoonIcon, SunIcon } from '@lucide/vue'

const colorMode = useColorMode()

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
