<template>
  <div
    class="theme-brand bg-background text-foreground relative isolate flex min-h-dvh flex-col items-center justify-center overflow-hidden py-12"
  >
    <div
      aria-hidden="true"
      class="from-sand/6 pointer-events-none absolute inset-0 -z-10 bg-linear-to-b via-transparent to-transparent"
    />
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(216_203_179/0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgb(216_203_179/0.07)_1px,transparent_1px)] mask-[radial-gradient(ellipse_at_center,black_30%,transparent_85%)] bg-size-[48px_48px] bg-center"
    />
    <div
      aria-hidden="true"
      class="bg-primary/20 pointer-events-none absolute -top-64 left-1/2 -z-10 size-160 -translate-x-1/2 rounded-full blur-3xl"
    />
    <div
      aria-hidden="true"
      class="bg-sand/10 pointer-events-none absolute -right-40 -bottom-56 -z-10 size-128 rounded-full blur-3xl"
    />

    <div class="wrapper flex w-full flex-col items-center">
      <AppLogo class="mb-10" />
      <slot />
    </div>
  </div>
</template>
