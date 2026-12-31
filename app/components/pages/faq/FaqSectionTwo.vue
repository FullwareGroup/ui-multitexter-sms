<template>
  <section
    class="wrapper grid gap-12 py-16 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-20 lg:py-24"
  >
    <aside class="hidden lg:block">
      <nav
        v-motion-fade-visible-once
        :delay="300"
        aria-label="On this page"
        class="sticky top-32"
      >
        <p
          class="text-muted-foreground text-xs font-semibold tracking-[0.2em] uppercase"
        >
          Topics
        </p>
        <ol class="border-border mt-5 border-l">
          <li v-for="(category, index) in sections" :key="category.id">
            <a
              :href="`#${category.id}`"
              :aria-current="activeId === category.id ? 'location' : undefined"
              :class="[
                '-ml-px flex items-baseline gap-3 border-l py-2 pl-4 text-sm transition-colors ease-in',
                activeId === category.id
                  ? 'border-primary text-foreground font-medium'
                  : 'text-muted-foreground hover:text-foreground border-transparent',
              ]"
              @click="activeId = category.id"
            >
              <span class="text-xs tabular-nums opacity-60">
                {{ formatIndex(index) }}
              </span>
              {{ category.label }}
            </a>
          </li>
        </ol>
      </nav>
    </aside>

    <div class="max-w-3xl space-y-16">
      <section
        v-for="(category, index) in sections"
        :id="category.id"
        :key="category.id"
        class="scroll-mt-32"
      >
        <div class="flex items-baseline gap-4">
          <span
            v-motion-fade-visible-once
            class="text-primary text-sm font-semibold tabular-nums"
          >
            {{ formatIndex(index) }}
          </span>
          <h2
            v-motion-reveal
            :delay="100"
            class="text-2xl font-semibold tracking-tight text-balance"
          >
            {{ category.title }}
          </h2>
        </div>

        <div
          v-motion-slide-visible-once-bottom
          :delay="200"
          class="bg-surface border-border mt-8 rounded-3xl border px-6 sm:px-8"
        >
          <UiAccordion :items="category.items" :multiple="true" />
        </div>
      </section>

      <section
        v-motion-slide-visible-once-bottom
        class="bg-surface border-border relative overflow-hidden rounded-3xl border p-8 sm:p-10"
      >
        <div
          aria-hidden="true"
          class="bg-primary/10 pointer-events-none absolute -right-20 -bottom-28 size-72 rounded-full blur-3xl"
        />
        <div
          class="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
        >
          <div class="max-w-md">
            <h2
              v-motion-reveal
              :delay="100"
              class="text-2xl font-semibold tracking-tight"
            >
              Still have questions?
            </h2>
            <p
              v-motion-fade-visible-once
              :delay="300"
              class="text-muted-foreground mt-3 leading-relaxed"
            >
              Can't find the answer you need? Our support team is happy to help.
            </p>
          </div>
          <div
            v-motion-fade-visible-once
            :delay="400"
            class="flex shrink-0 flex-wrap gap-3"
          >
            <a
              href="mailto:support@multitexter.com"
              class="bg-primary dark:text-dark-blue hover:bg-primary/85 focus-visible:ring-primary/40 inline-flex h-11 items-center justify-center gap-2 rounded-lg px-6 text-sm font-semibold text-white transition-colors ease-in outline-none focus-visible:ring-3"
            >
              <Mail class="size-4" />
              Email support
            </a>
            <NuxtLink
              to="/contact"
              class="border-border hover:bg-primary/10 focus-visible:ring-primary/30 inline-flex h-11 items-center rounded-lg border px-6 text-sm font-semibold transition-colors ease-in outline-none focus-visible:ring-3"
            >
              Contact us
            </NuxtLink>
          </div>
        </div>
      </section>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Mail } from '@lucide/vue'
import FaqAnswer from '@/components/pages/faq/FaqAnswer.vue'

const { categories } = useFaqs()

const sections = categories.map((category) => ({
  ...category,
  items: category.faqs.map((faq, index) => ({
    value: `${category.id}-${index + 1}`,
    title: faq.question,
    content: () => h(FaqAnswer, { faq }),
  })),
}))

const activeId = ref(sections[0]?.id)
const sectionEls = ref<HTMLElement[]>([])

const formatIndex = (index: number) => String(index + 1).padStart(2, '0')

onMounted(() => {
  sectionEls.value = sections
    .map(({ id }) => document.getElementById(id))
    .filter((el): el is HTMLElement => el !== null)
})

useIntersectionObserver(
  sectionEls,
  (entries) => {
    const visible = entries.find((entry) => entry.isIntersecting)
    if (visible) activeId.value = visible.target.id
  },
  { rootMargin: '-30% 0px -65% 0px' },
)
</script>
