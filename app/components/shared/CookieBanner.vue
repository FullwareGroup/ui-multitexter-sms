<template>
  <Transition
    appear
    enter-active-class="transition duration-300 ease-out motion-reduce:transition-none"
    enter-from-class="translate-y-4 opacity-0"
    leave-active-class="transition duration-200 ease-in motion-reduce:transition-none"
    leave-to-class="translate-y-4 opacity-0"
  >
    <section
      v-if="!consent && !isHidden"
      aria-labelledby="cookie-notice-title"
      class="theme-brand bg-surface border-border text-foreground fixed inset-x-4 bottom-24 z-40 rounded-2xl border p-5 shadow-lg shadow-black/20 sm:right-24 sm:bottom-6 sm:left-auto sm:max-w-md"
    >
      <div class="flex gap-3">
        <Cookie class="text-primary mt-0.5 size-5 shrink-0" />
        <div>
          <p id="cookie-notice-title" class="font-semibold">Your Privacy</p>
          <p class="text-muted-foreground mt-1.5 text-sm leading-relaxed">
            We use cookies to improve your experience on our site and to show
            you personalized content. See how we handle your data in our
            <NuxtLink
              to="/privacy-policy"
              class="text-primary font-medium hover:underline"
            >
              Privacy Policy </NuxtLink
            >.
          </p>
        </div>
      </div>

      <div class="mt-4 flex justify-end gap-2">
        <UiButton
          size="sm"
          radius="lg"
          variant="outline"
          @click="consent = 'declined'"
        >
          Decline
        </UiButton>
        <UiButton size="sm" radius="lg" @click="consent = 'accepted'">
          I accept
        </UiButton>
      </div>
    </section>
  </Transition>
</template>

<script setup lang="ts">
import { Cookie } from '@lucide/vue'

const route = useRoute()

const consent = useCookieConsent()

const hiddenLayouts = ['dashboard', 'auth']

const isHidden = computed(() =>
  hiddenLayouts.includes(route.meta.layout as string),
)
</script>
