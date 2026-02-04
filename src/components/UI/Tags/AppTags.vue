<script setup>
import { ref, computed } from 'vue'
import AppTag from './AppTag.vue'
import AppChevronIcon from '../Icons/AppChevronIcon.vue'

const props = defineProps({
  tags: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['remove'])

const showAll = ref(false)

const MAX_VISIBLE = 7

const hasOverflow = computed(() => props.tags.length > MAX_VISIBLE)

const visibleTags = computed(() => {
  if (!hasOverflow.value || showAll.value) return props.tags
  return props.tags.slice(0, MAX_VISIBLE)
})

const remainingCount = computed(() => {
  return props.tags.length - MAX_VISIBLE
})

</script>

<template>
  <div class="flex flex-wrap gap-2 items-center">
    <AppTag
      v-for="tag in visibleTags"
      :key="tag"
      :label="tag"
    />

    <button
      v-if="hasOverflow && !showAll"
      class="px-4 py-2 text-xs rounded-full border border-gray-300 text-gray-500 hover:text-gray-800 flex items-center gap-2"
      @click="showAll = true"
    >
      Show {{ remainingCount }} more
      <AppChevronIcon class="rotate-90"/>
    </button>

    <button
      v-if="hasOverflow && showAll"
      class="px-4 py-2 text-xs rounded-full border border-gray-300 text-gray-500 hover:text-gray-800 flex items-center gap-2"
      @click="showAll = false"
    >
      Show less
      <AppChevronIcon class="-rotate-90"/>

    </button>
  </div>
</template>