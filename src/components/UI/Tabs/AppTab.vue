<script setup>
import { inject, computed } from 'vue'

const props = defineProps({
  label: { type: String, required: true },
  value: { type: String, required: true },
})

const tabs = inject('tabs')
if (!tabs) throw new Error('AppTab must be used inside AppTabs')

const isActive = computed(() => tabs.value() === props.value)

function select() {
  tabs.set(props.value)
}
</script>

<template>
  <button
    type="button"
    class="mt-6 transition inline-flex uppercase items-center px-6 py-2.5 text-xs font-semibold rounded-t-lg hover:cursor-pointer"
    @click="select"
    :class="isActive
      ? 'bg-theme-orange text-white'
      : 'bg-gray-200 text-gray-800 hover:bg-gray-300'"
  >
    {{ props.label }}
  </button>
</template>
