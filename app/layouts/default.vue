<template>
  <div
    class="theme-brand bg-background text-foreground flex min-h-screen flex-col"
  >
    <AppHeader />
    <div class="bg-background relative -mt-15 flex-1">
      <slot />
    </div>
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
const colorMode = useColorMode()

useHead({
  meta: [
    {
      name: 'theme-color',
      content: () => (colorMode.value === 'dark' ? '#1e1e1c' : '#ebe5d9'),
    },
  ],
})
</script>
