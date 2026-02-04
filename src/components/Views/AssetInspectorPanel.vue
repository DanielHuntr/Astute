<script setup>
    import { onMounted, computed, watch, ref } from 'vue';
    import { useAssetsStore } from '@/stores/AssetsStore.js'
    import { storeToRefs } from 'pinia';
    import AppFavouriteIcon from '../UI/Icons/AppFavouriteIcon.vue';
    import AppDownloadIcon from '../UI/Icons/AppDownloadIcon.vue';
    import formatBytes from '@/helpers/formatBytes.js'
    import formatDate from '@/helpers/formatDate.js'
    import AppImageEnlargeIcon from '../UI/Icons/AppImageEnlargeIcon.vue';
    import AppTags from '../UI/Tags/AppTags.vue';
    import AppSparklesIcon from '../UI/Icons/AppSparklesIcon.vue';
    import AppInspectorPane from '../UI/Panes/AppInspectorPane.vue';
    import AppCalendarsicon from '../UI/Icons/AppCalendarsicon.vue';
    import ImageLightbox from './ImageLightbox.vue';

    const store = useAssetsStore()
    const { assets } = storeToRefs(store)

    const props = defineProps({
        assetId: { type: [String, Number] }
    })

    onMounted(async () => {
        await store.fill()
    })
    
    const asset = computed(() => {
        const id = Number(props.assetId)
        return assets.value.find(a => Number(a.id) === id)
    })

    const lightboxState = ref(false)
    const openLightbox = computed(() => {
        lightboxState.value = !lightboxState.value
        console.log(lightboxState)
    })

</script>
<template>
    <div class="flex py-6 border-b border-gray-300">
        <h3 class="text-sm font-bold">File Info</h3>
    </div>

    <div class="flex flex-col py-6">
        <div class="flex flex-row justify-between">
            <h3 class=" font-bold text-sm">{{ asset.image_name || asset.image_path.split("/").pop() }}</h3>
            <div class="inline-flex ml-auto gap-4">
                <button  class="cursor-pointer inline-flex items-center"><AppFavouriteIcon :rowId="asset.id" :favourited="Boolean(asset.favourited)" :showByDefault="true"/></button>
                <a class="text-theme-orange cursor-pointer" :href="asset.image_path" download><AppDownloadIcon/></a>
            </div>
        </div>
        <div class="flex gap-4 items-center mt-2 text-xs text-gray-500">
            <p class="uppercase">{{ asset.file_type }}</p>
            <p>{{ asset.image_dimensions.width }} x {{ asset.image_dimensions.height }} px</p>
            <p>{{ formatBytes(asset.file_size )}}</p>
        </div>

        <div class="block w-full mt-6 relative border-b pb-6 border-gray-300">
            <img :src="asset.image_path" :alt="asset.description"/>
            <button @click="lightboxState = true" class="cursor-pointer absolute grid place-items-center top-0 h-full w-full">
                <AppImageEnlargeIcon class="h-8 w-8"/>
            </button>
        </div>

        <AppInspectorPane :showActionLabel="true" label="Tags">
            <template #icon>
                <span><AppSparklesIcon/></span>
            </template>
             <template #content>
                <AppTags :tags="asset.tags"></AppTags>
             </template>
        </AppInspectorPane>

        <AppInspectorPane :showActionLabel="true" label="Description">
            <template #icon>
                <span><AppSparklesIcon/></span>
            </template>
             <template #content>
                <p class="text-sm">{{ asset.description }}</p>
             </template>
        </AppInspectorPane>

        <AppInspectorPane :showActionLabel="false" label="File History">
            <template #icon>
                <span><AppCalendarsicon/></span>
            </template>
             <template #content>
                <p class="text-xs text-gray-500">Date added: {{ formatDate(asset.created_at) }}</p>
             </template>
        </AppInspectorPane>

    </div>

    <ImageLightbox v-if="lightboxState === true" @select="lightboxState = $emit" :asset="asset"/>

</template>