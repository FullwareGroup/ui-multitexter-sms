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
        Legal
      </p>
      <h1
        v-motion-reveal
        :delay="100"
        class="mt-4 text-4xl leading-[1.15] font-semibold tracking-tight text-balance sm:text-5xl xl:text-6xl"
      >
        Terms of Service
      </h1>
      <p
        v-motion-fade-visible-once
        :delay="300"
        class="text-muted-foreground mt-6 max-w-2xl text-base leading-relaxed sm:text-lg"
      >
        The rules for using Multitexter and its services. Please read them
        carefully before you sign up.
      </p>
      <p
        v-motion-fade-visible-once
        :delay="400"
        class="text-muted-foreground mt-8 text-sm"
      >
        Last updated
        <time datetime="2026-12-17" class="text-foreground font-medium">
          17 December 2026
        </time>
      </p>
    </div>
  </section>
</template>
