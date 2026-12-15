<template>
  <section class="border-border relative overflow-hidden border-b">
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--color-muted-foreground)_1px,transparent_1px)] mask-[linear-gradient(to_bottom,black,transparent)] bg-size-[24px_24px] opacity-25"
    />
    <div
      aria-hidden="true"
      class="bg-primary/15 pointer-events-none absolute -top-56 -right-32 size-144 rounded-full blur-3xl"
    />

    <div class="wrapper relative py-16 lg:py-24">
      <p
        v-motion-fade-visible-once
        class="text-primary text-xs font-semibold tracking-[0.25em] uppercase"
      >
        FAQs
      </p>
      <h1
        v-motion-reveal
        :delay="100"
        class="mt-4 max-w-3xl text-4xl leading-[1.15] font-semibold tracking-tight text-balance sm:text-5xl xl:text-6xl"
      >
        Frequently asked questions
      </h1>
      <p
        v-motion-fade-visible-once
        :delay="300"
        class="text-muted-foreground mt-6 max-w-2xl text-base leading-relaxed sm:text-lg"
      >
        Answers to common questions about registering, funding your account,
        sending bulk SMS, Sender IDs and the Multitexter SMS API.
      </p>

      <nav
        v-motion-fade-visible-once
        :delay="450"
        aria-label="FAQ topics"
        class="mt-10"
      >
        <ul class="flex flex-wrap gap-2">
          <li v-for="category in categories" :key="category.id">
            <a
              :href="`#${category.id}`"
              class="border-border bg-surface/70 text-muted-foreground hover:border-primary/40 hover:text-foreground focus-visible:ring-primary/35 inline-flex h-9 items-center gap-2 rounded-full border px-4 text-sm font-medium backdrop-blur-sm transition-colors ease-in outline-none focus-visible:ring-3"
            >
              {{ category.label }}
              <span class="text-primary/70 tabular-nums">
                {{ category.faqs.length }}
              </span>
            </a>
          </li>
        </ul>
      </nav>
    </div>
  </section>
</template>

<script setup lang="ts">
const { categories } = useFaqs()
</script>
