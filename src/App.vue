<script setup lang="ts">
  import AssetViewPage from './components/Pages/AssetViewPage.vue';
</script>

<template>

  <div class="flex flex-wrap mx-auto">
      <div id="template-header" class="flex items-center p-4">
        <a href="/" title="Astute Graphics Website">
          <img src="/ag-logo-full-dark.svg" alt="Astute Graphics Logo"/>
        </a>
      </div>
      <div id="template-body" class="flex w-full">
          <div class="flex flex-1 items-start">
            <aside
              id="template-nav"
              class="sticky top-0 h-dvh w-full max-w-52.5 bg-gray-100">
              <!-- nav -->
            </aside>

            <main id="template-main" class="flex-1">
              <AssetViewPage></AssetViewPage>
            </main>
        </div>
      </div>
  </div>
</template>

<style scoped>
</style>
