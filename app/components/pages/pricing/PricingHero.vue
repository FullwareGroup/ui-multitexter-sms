<template>
  <section class="border-border relative overflow-hidden border-b pt-15">
    <div
      aria-hidden="true"
      class="bg-primary/15 pointer-events-none absolute -top-56 -right-32 size-144 rounded-full blur-3xl"
    />

    <div class="wrapper relative py-16 lg:py-24">
      <p
        v-motion-fade-visible-once
        class="text-primary text-xs font-semibold tracking-[0.25em] uppercase"
      >
        Pricing
      </p>
      <h1
        v-motion-reveal
        :delay="100"
        class="mt-4 max-w-3xl text-4xl leading-[1.15] font-semibold tracking-tight text-balance sm:text-5xl xl:text-6xl"
      >
        The more you send, the less you pay.
      </h1>
      <p
        v-motion-fade-visible-once
        :delay="300"
        class="text-muted-foreground mt-6 max-w-2xl text-base leading-relaxed sm:text-lg"
      >
        Our pricing is simple: Buy Unit as you need them, and the more you buy,
        the lower your price per unit. There's no maximum limit to the units you
        can purchase at any time.
      </p>

      <div
        v-motion-fade-visible-once
        :delay="450"
        class="mt-8 flex flex-wrap gap-3"
      >
        <a
          href="#calculator"
          class="bg-primary dark:text-dark-blue hover:bg-primary/85 focus-visible:ring-primary/40 flex h-11 items-center gap-2 rounded-lg px-6 text-sm font-semibold text-white transition-colors ease-in outline-none focus-visible:ring-3"
        >
          <Calculator class="size-4" />
          Calculate your cost
        </a>
        <NuxtLink
          to="/contact-sales"
          class="border-border hover:bg-primary/10 focus-visible:ring-primary/30 flex h-11 items-center gap-2 rounded-lg border px-6 text-sm font-semibold transition-colors ease-in outline-none focus-visible:ring-3"
        >
          Talk to sales
          <ArrowRight class="size-4" />
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ArrowRight, Calculator } from '@lucide/vue'
</script>
