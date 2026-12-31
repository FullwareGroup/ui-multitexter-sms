<template>
  <section :id="id" class="scroll-mt-32 py-12 first:pt-0">
    <div class="flex items-baseline gap-4">
      <span
        v-motion-fade-visible-once
        class="text-primary text-sm font-semibold tabular-nums"
      >
        {{ String(number).padStart(2, '0') }}
      </span>
      <h2
        v-motion-reveal
        :delay="100"
        class="text-2xl font-semibold tracking-tight text-balance"
      >
        {{ title }}
      </h2>
    </div>

    <div
      v-motion-fade-visible-once
      :delay="250"
      class="text-muted-foreground [&_a]:text-primary [&_strong]:text-foreground [&_ul]:marker:text-primary mt-6 space-y-6 leading-relaxed [&_a]:font-medium [&_a]:underline-offset-4 [&_a]:hover:underline [&_strong]:font-semibold [&_ul]:list-disc [&_ul]:space-y-3 [&_ul]:pl-5 [&_ul>li]:pl-2"
    >
      <slot />
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{
  id: string
  number: number
  title: string
}>()
</script>
