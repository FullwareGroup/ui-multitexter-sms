<template>
  <section class="relative overflow-hidden pt-15">
    <div
      aria-hidden="true"
      class="bg-primary/15 pointer-events-none absolute -top-56 -right-32 size-144 rounded-full blur-3xl"
    />

    <div
      class="wrapper relative grid items-center gap-12 py-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:py-24 xl:gap-20"
    >
      <div>
        <h1
          class="text-4xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-5xl xl:text-6xl"
        >
          Send Bulk SMS.
          <span class="text-primary block">Save time, save money.</span>
        </h1>

        <p
          class="text-muted-foreground mt-6 max-w-xl text-base leading-relaxed sm:text-lg"
        >
          Reach thousands of people on any network in Nigeria with one click, at
          4 units per SMS, with instant delivery reports.
        </p>

        <div class="mt-8">
          <NuxtLink
            to="/signup"
            class="bg-primary dark:text-dark-blue hover:bg-primary/85 focus-visible:ring-primary/40 inline-flex h-12 items-center gap-2 rounded-lg px-6 text-sm font-semibold text-white transition-colors ease-in outline-none focus-visible:ring-3"
          >
            Start here
            <ArrowRight class="size-4" />
          </NuxtLink>
        </div>
      </div>

      <div>
        <HomeHeroIllustration />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ArrowRight } from '@lucide/vue'
</script>
