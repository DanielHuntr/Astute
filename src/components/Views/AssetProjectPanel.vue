<script setup>
import { ref } from 'vue'
import AssetInspectorPanel from './AssetInspectorPanel.vue';
import AssetEditPanel from './AssetEditPanel.vue';

const props = defineProps({
    assetId: { type: Object }
})

const projectTags = ref(['Branding', 'Design Team', '2025', 'In Progress'])

const projectURLs = ref([
    "https://www.astutegraphics.com",
    "https://www.adidas.com",
    "https://www.superlongannoyingurl.com",
])


</script>
<template>
    <h2 class="w-full text-lg text-theme-orange font-normal uppercase">Quasar branding</h2>
    
    <AssetInspectorPanel v-if="props.assetId" :assetId="props.assetId"></AssetInspectorPanel>
    <AssetEditPanel :tags="projectTags" :urls="projectURLs" v-else></AssetEditPanel>

</template>