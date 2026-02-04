<script setup>
    import { provide, onMounted } from 'vue'
    import { useTabsStore } from '@/stores/AssetsTabStore';
    
    const tabsStore = useTabsStore()

    onMounted(() => {
      tabsStore.loadTab()
    })

    provide('tabs', {
        value: () => tabsStore.activeTab,
        set: (v) => tabsStore.setTab(v)
    })
</script>

<template>
  <div class="flex gap-2 items-center border-b  border-gray-300">
    <slot />
  </div>
</template>