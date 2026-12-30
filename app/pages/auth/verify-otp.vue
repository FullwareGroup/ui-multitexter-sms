<template>
  <VerifyOTPForm />
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  middleware: [
    'guest',
    () => {
      if (!useOtpFlow().flow.value) return navigateTo('/login')
    },
  ],
})

useHead({
  title: 'Verify OTP',
})
</script>
