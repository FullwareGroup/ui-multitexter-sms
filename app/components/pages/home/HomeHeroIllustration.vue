<template>
  <div class="relative mx-auto w-full max-w-2xl">
    <!-- The phone's shadow. It sits behind the phone in the image, so it isn't cut off at the image edge. -->
    <div
      aria-hidden="true"
      class="absolute top-[9.84%] left-[3.13%] h-[80.3%] w-[33%] rounded-[14%/7.2%] shadow-2xl shadow-black/35 dark:shadow-black/60"
    />
    <NuxtImg
      src="/images/hero-bulk-sms.webp"
      alt="One bulk SMS sent from the sender name MultiTexter to 12,480 contacts"
      width="800"
      height="640"
      fetchpriority="high"
      class="relative h-auto w-full"
    />
  </div>
</template>
