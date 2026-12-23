<template>
  <div class="py-6">
    <div class="dashboard-wrapper">
      <h1 class="text-2xl font-bold tracking-tight">Notifications</h1>
      <p class="text-muted-foreground mt-1 max-w-xl text-sm">
        Updates about your account, payments, sender IDs and verification.
      </p>

      <NotificationListing class="mt-6 max-w-3xl" />
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'dashboard',
  middleware: 'auth',
})

useHead({
  title: 'Notifications',
})
</script>
