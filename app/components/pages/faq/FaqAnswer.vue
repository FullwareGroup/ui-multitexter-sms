<template>
  <p><FaqRichText :text="faq.answer" /></p>
  <ul v-if="faq.list" class="mt-4 space-y-2.5">
    <li v-for="(entry, index) in faq.list" :key="index" class="flex gap-3">
      <span
        aria-hidden="true"
        class="bg-primary mt-2.5 size-1.5 shrink-0 rounded-full"
      />
      <span><FaqRichText :text="entry" /></span>
    </li>
  </ul>
</template>

<script setup lang="ts">
import type { Faq } from '@/types/faq'

defineProps<{ faq: Faq }>()
</script>
