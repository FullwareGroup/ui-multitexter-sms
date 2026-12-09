<template>
  <div v-if="banners.length" class="dashboard-wrapper space-y-3 pt-6">
    <div
      v-for="banner in banners"
      :key="banner.id"
      class="flex gap-3 rounded-xl border p-4 text-sm"
      :style="{
        borderColor: `${broadcastColor(banner.color)}33`,
        backgroundColor: `${broadcastColor(banner.color)}1a`,
      }"
    >
      <component
        :is="broadcastIcon(banner.category)"
        class="mt-0.5 size-4 shrink-0"
        :style="{ color: broadcastColor(banner.color) }"
      />
      <div class="min-w-0 flex-1">
        <p class="font-medium">{{ banner.title }}</p>
        <p class="text-muted-foreground mt-0.5 whitespace-pre-line">
          {{ banner.message }}
        </p>
      </div>
      <button
        v-if="banner.closeable"
        type="button"
        class="text-muted-foreground hover:text-foreground focus-visible:ring-primary/35 -m-1 inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors outline-none hover:bg-black/5 focus-visible:ring-3 dark:hover:bg-white/10"
        aria-label="Dismiss"
        @click="dismiss(banner)"
      >
        <XIcon class="size-4" />
      </button>
    </div>
  </div>

  <BroadcastModal
    v-if="modal"
    v-model:open="modalOpen"
    :broadcast="modal"
    @dismiss="dismiss"
  />
</template>

<script setup lang="ts">
import { XIcon } from '@lucide/vue'
import type { Broadcast } from '@/types/broadcast'

const route = useRoute()
const { loadBroadcasts, dismissBroadcast } = useBroadcasts()
const modalShown = useState('broadcast-modal-shown', () => false)

const broadcasts = ref<Broadcast[]>([])
const modal = ref<Broadcast | null>(null)
const modalOpen = ref(false)

const banners = computed(() =>
  broadcasts.value.filter((b) => b.type === 'banner'),
)

const refresh = async () => {
  broadcasts.value = await loadBroadcasts()
  if (modalShown.value) return
  const first = broadcasts.value.find((b) => b.type === 'modal')
  if (!first) return
  modalShown.value = true
  modal.value = first
  modalOpen.value = true
}

const dismiss = (broadcast: Broadcast) => {
  dismissBroadcast(broadcast)
  broadcasts.value = broadcasts.value.filter((b) => b.id !== broadcast.id)
}

watch(() => route.path, refresh)

const onVisibilityChange = () => {
  if (document.visibilityState === 'visible') refresh()
}

onMounted(() => {
  refresh()
  document.addEventListener('visibilitychange', onVisibilityChange)
})

onBeforeUnmount(() => {
  document.removeEventListener('visibilitychange', onVisibilityChange)
})
</script>
