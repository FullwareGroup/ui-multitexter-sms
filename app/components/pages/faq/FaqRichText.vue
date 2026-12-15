<template>
  <template v-for="(part, index) in parts" :key="index">
    <template v-if="typeof part === 'string'">{{ part }}</template>
    <NuxtLink
      v-else
      :to="part.to"
      :target="isExternal(part.to) ? '_blank' : undefined"
      class="text-primary font-medium underline-offset-4 hover:underline"
    >
      {{ part.text }}
    </NuxtLink>
  </template>
</template>

<script setup lang="ts">
import type { FaqText } from '@/types/faq'

const props = defineProps<{ text: FaqText }>()

const parts = computed(() =>
  typeof props.text === 'string' ? [props.text] : props.text,
)

const isExternal = (to: string) => to.startsWith('http')
</script>
