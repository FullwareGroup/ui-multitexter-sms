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
        Blog
      </p>
      <h1
        v-motion-reveal
        :delay="100"
        class="mt-4 max-w-3xl text-4xl leading-[1.15] font-semibold tracking-tight text-balance sm:text-5xl xl:text-6xl"
      >
        Tips and guides for smarter SMS.
      </h1>
      <p
        v-motion-fade-visible-once
        :delay="300"
        class="text-muted-foreground mt-6 max-w-2xl text-base leading-relaxed sm:text-lg"
      >
        How-tos, ideas and updates to help your business reach more people with
        bulk SMS.
      </p>
    </div>
  </section>
</template>
