<template>
  <div class="divide-border divide-y">
    <div v-for="(item, index) in items" :key="item.value">
      <h3 class="flex">
        <button
          :id="triggerId(index)"
          type="button"
          :disabled="item.disabled"
          :aria-expanded="isOpen(item)"
          :aria-controls="panelId(index)"
          class="group focus-visible:ring-primary/35 flex flex-1 cursor-pointer items-center justify-between gap-4 rounded-lg py-5 text-left font-medium outline-none focus-visible:ring-3 disabled:cursor-not-allowed disabled:opacity-50"
          @click="toggle(item)"
        >
          {{ item.title }}
          <ChevronDown
            aria-hidden="true"
            class="text-muted-foreground group-enabled:group-hover:text-primary group-aria-expanded:text-primary size-4 shrink-0 transition duration-300 group-aria-expanded:rotate-180 motion-reduce:transition-none"
          />
        </button>
      </h3>

      <div
        :id="panelId(index)"
        role="region"
        :aria-labelledby="triggerId(index)"
        :class="[
          'grid transition-[grid-template-rows,visibility] duration-300 ease-out',
          isOpen(item)
            ? 'visible grid-rows-[1fr]'
            : 'invisible grid-rows-[0fr]',
        ]"
      >
        <div class="overflow-hidden">
          <div class="text-muted-foreground pr-8 pb-5 leading-relaxed">
            <template v-if="typeof item.content === 'string'">
              {{ item.content }}
            </template>
            <component :is="item.content" v-else />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Component } from 'vue'
import { ChevronDown } from '@lucide/vue'

export interface AccordionItem {
  value: string | number
  title: string
  content: string | Component
  disabled?: boolean
}

interface Props {
  items: AccordionItem[]
  multiple?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  multiple: false,
})

const model = defineModel<AccordionItem['value'][]>({ default: () => [] })

const baseId = `ui-accordion-${useId()}`
const triggerId = (index: number) => `${baseId}-trigger-${index}`
const panelId = (index: number) => `${baseId}-panel-${index}`

const isOpen = (item: AccordionItem) => model.value.includes(item.value)

const toggle = (item: AccordionItem) => {
  if (isOpen(item)) {
    model.value = model.value.filter((value) => value !== item.value)
  } else {
    model.value = props.multiple ? [...model.value, item.value] : [item.value]
  }
}
</script>
