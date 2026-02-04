<script setup>
    import formatBytes from '@/helpers/formatBytes.js'

    import AppCancelIcon from '../UI/Icons/AppCancelIcon.vue';
    import AppChevronIcon from '../UI/Icons/AppChevronIcon.vue';
    import AppFavouriteIcon from '../UI/Icons/AppFavouriteIcon.vue';
    import AppDownloadIcon from '../UI/Icons/AppDownloadIcon.vue';


    const props = defineProps({
        asset: { type: Object, required: true }
    })

    const emit = defineEmits(['select'])
</script>
<template>
    <div class="fixed grid place-content-center h-dvh w-full top-0 left-0 z-20">
        <button @click="$emit('select')" class="absolute top-5 right-5 z-10 text-gray-400 focus-within:text-gray-100 hover:text-gray-100 cursor-pointer">
            <AppCancelIcon/>
        </button>
        <div id="bg" class="absolute h-dvh w-full bg-gray-900 opacity-90 top-0 left-0"></div>
        <div id="lightbox" class="w-full grid grid-cols-4 z-5">
            <button class="h-full inline-flex items-center justify-end p-8 text-white cursor-pointer">
                <AppChevronIcon class="rotate-180 w-10 h-10"/>
            </button>
            <div class="flex flex-col gap-2 col-span-2">

                <div class="flex flex-row justify-between items-center text-white" >
                    <h3 class="font-bold text-xl">{{ props.asset.image_name || props.asset.image_path.split("/").pop() }}</h3>
                    <div class="inline-flex ml-auto gap-4">
                        <button class="cursor-pointer inline-flex items-center"><AppFavouriteIcon class="w-5 h-5" :rowId="props.asset.id" :favourited="Boolean(props.asset.favourited)" :showByDefault="true"/></button>
                        <a class="cursor-pointer" :href="props.asset.image_path" download><AppDownloadIcon class="w-5 h-5" /></a>
                    </div>
                </div>

                <div class="block w-full mt-2 relative">
                    <img class="max-h-200 object-contain" :src="asset.image_path" :alt="asset.description"/>
                    <button @click="lightboxState = true" class="cursor-pointer absolute grid place-items-center top-0 h-full w-full">
                        <AppImageEnlargeIcon class="h-8 w-8"/>
                    </button>
                </div>
        
                <div class="flex gap-4 items-center mt-2 text-xs text-gray-500">
                    <p class="uppercase">{{ props.asset.file_type }}</p>
                    <p>{{ props.asset.image_dimensions.width }} x {{ props.asset.image_dimensions.height }} px</p>
                    <p>{{ formatBytes(props.asset.file_size )}}</p>
                </div>
                
            </div>
            <button class="h-full cursor-pointer inline-flex items-center justify-start p-8 text-white">
                <AppChevronIcon class="w-10 h-10"/>
            </button>
        </div>
    </div>
</template>