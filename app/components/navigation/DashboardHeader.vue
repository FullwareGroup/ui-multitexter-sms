<template>
  <header
    class="border-border bg-background/50 sticky top-0 z-40 w-full border-b backdrop-blur-lg backdrop-saturate-180"
  >
    <div class="dashboard-wrapper">
      <div class="relative flex h-16 w-full items-center justify-between gap-3">
        <div class="flex items-center gap-2">
          <button
            class="hover:bg-grey dark:hover:bg-grey/5 flex size-8 cursor-pointer items-center justify-center rounded-lg transition-colors ease-in lg:hidden"
            type="button"
            aria-label="Toggle menu"
            @click="$emit('toggle')"
          >
            <MenuIcon :size="18" />
          </button>
        </div>
        <div class="flex items-center gap-3 sm:gap-5">
          <ThemeToggle />
          <NotificationBell />
          <div class="flex items-center gap-2">
            <CoinsIcon class="text-primary size-4" />
            <span v-if="userDetail" class="text-sm font-bold">
              {{ formatNumberWithComma(userDetail.balance) }}
            </span>
            <UiSkeleton v-else class="h-4 w-16 rounded" />
          </div>
          <UiButton
            variant="outline"
            radius="lg"
            raised
            size="md"
            @click="navigateTo('/dashboard/buy-sms-online')"
          >
            Buy SMS Unit
          </UiButton>
        </div>
      </div>
    </div>
    <UiNetworkStatus />
  </header>
</template>

<script setup lang="ts">
import { CoinsIcon, MenuIcon } from '@lucide/vue'

defineEmits(['toggle'])

const { userDetail } = storeToRefs(useUserStore())
</script>
