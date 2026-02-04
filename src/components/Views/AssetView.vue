<script setup>
    import { ref, computed } from 'vue';
    import formatBytes from '@/helpers/formatBytes.js'
    import formatDate from '@/helpers/formatDate.js'
    import AppButtons from '../UI/Buttons/AppButtons.vue';
    import AppSecondaryButton from '../UI/Buttons/AppSecondaryButton.vue'
    import AppInputSearch from '../UI/Forms/AppInputSearch.vue';

    import { onMounted } from 'vue';
    import { storeToRefs } from 'pinia';
    import { useAssetsStore } from '@/stores/AssetsStore.js'
    import { useTabsStore } from '@/stores/AssetsTabStore';
    import AppFavouriteIcon from '../UI/Icons/AppFavouriteIcon.vue';
    import AppMenuDotsIcon from '../UI/Icons/AppMenuDotsIcon.vue';
    import AppPlusIcon from '../UI/Icons/AppPlusIcon.vue';
    import AppUploadIcon from '../UI/Icons/AppUploadIcon.vue';
    import AppChevronIcon from '../UI/Icons/AppChevronIcon.vue';
    import AppListIcon from '../UI/Icons/AppListIcon.vue';
    import AppGridIcon from '../UI/Icons/AppGridIcon.vue';
    import AppDownloadIcon from '../UI/Icons/AppDownloadIcon.vue';
    import AppImageEnlargeIcon from '../UI/Icons/AppImageEnlargeIcon.vue'
    import ImageLightbox from './ImageLightbox.vue';
import AppCheckbox from '../UI/Forms/AppCheckbox.vue';

    const activeAsset = ref()
    const openLightbox = (asset) => {
        activeAsset.value = asset
    }

    const lightboxComponent = computed(() => {
        if (!activeAsset.value) return null
        return ImageLightbox
    })

    const toggleSelect = (id) => {
        const i = selectedAssets.value.indexOf(id)
        if (i === -1) {
            selectedAssets.value.push(id)
        } else {
            selectedAssets.value.splice(i, 1)
        }
    }

    const selectedAssets = ref([])

    const highlightAsset = (id) => {
    return selectedAssets.value.includes(id)
        ? 'border-1 border-theme-orange hover:border-theme-orange'
        : 'border border-gray-300 hover:border-gray-400'
    }

    const assetStore = useAssetsStore()
    const tabsStore = useTabsStore()
    const { assets } = storeToRefs(assetStore) 
    const { activeTab } = storeToRefs(tabsStore) 


    onMounted(async () => {
        await assetStore.fill()
    })

    const getFileName = (asset) =>
    asset.image_name || asset.image_path.split('/').pop()

    const tableStyle = ref('row')
    const assetQuery = ref('')
    const sortMode = ref('date')
    let sortDir = ref(1)

    const setSortByFileName = () => {
        sortMode.value = 'name'
        sortDir.value *= -1
    }

    const sortByDate = (list) => {
        return [...list].sort((a, b) => {
            if (a.updated_at < b.updated_at) return 1
            if (a.updated_at > b.updated_at) return -1
            return 0
        })
    }

    const sortByName = (list) => {
        return [...list].sort((a, b) => {
            const nameA = getFileName(a).toLowerCase()
            const nameB = getFileName(b).toLowerCase()

            if (nameA < nameB) return -1 * sortDir.value
            if (nameA > nameB) return  1 * sortDir.value
            return 0
        })
    }

    const filteredAssets = computed(() => {
        const q = assetQuery.value.toLowerCase().trim()

        let list = assets.value

        if (activeTab.value === 'archived') {
            list = list.filter(a => a.archived === true)
        } else {
            list = list.filter(a => a.archived !== true)
        }

        if (q) {
            list = list.filter(asset => {
            const name = asset.image_name?.toLowerCase() || ''
            const path = asset.image_path?.toLowerCase().split("/").pop() || ''
            return name.includes(q) || path.includes(q)
            })
        }

        if (sortMode.value === 'name') {
            return sortByName(list)
        }

        return sortByDate(list)
    })

    const emits = defineEmits(['selected'])

</script>
<template>
    <div class="grid lg:grid-cols-2 md:grid-cols-1 gap-4 mt-4 justify-between items-center">
        <AppButtons class="md:w-100">
            <AppSecondaryButton label="New Folder">
                <template #icon><AppPlusIcon/></template>
            </AppSecondaryButton>
            <AppSecondaryButton label="Upload Files">
                <template #icon><AppUploadIcon/></template>
            </AppSecondaryButton>
        </AppButtons>
        <AppInputSearch v-model="assetQuery" class="w-80" placeholder="Search this Project" />
    </div>

    <div class="flex items-center mt-6 mb-2 gap-3.5 justify-end">
        <button @click="tableStyle = 'row'"><AppListIcon :class="tableStyle === 'row' ? 'text-theme-orange' : 'text-gray-500 hover:text-gray-700'" class=" cursor-pointer" /></button>
        <button @click="tableStyle = 'grid'"><AppGridIcon :class="tableStyle === 'grid' ? 'text-theme-orange' : 'text-gray-500 hover:text-gray-700'" class="cursor-pointer" /></button>
    </div>

    <table v-if="tableStyle === 'row'" class="table-auto w-full">
        <thead class="sticky top-0 bg-white after:content-[''] after:border-b after:border-gray-300 after:absolute after:bottom-0 after:w-full">
            <tr>
                <th class="w-5">
                    <AppCheckbox />
                </th>
                <th class="w-25"></th>
                <th class="cursor-pointer" @click="setSortByFileName()">
                    <div class="flex gap-1 font-medium items-center">
                        <span>Filename</span>
                        <span><AppChevronIcon :class="sortDir === -1 ? '-rotate-90' : 'rotate-90'" /></span>
                    </div>
                </th>
                <th class="w-25"></th>
                <th class="w-25">
                    <span>Kind</span>
                </th>
                <th class="w-25">
                    <span>Size</span>
                </th>
                <th class="w-50">
                    <span>Added / Modified</span>
                </th>
                <th class="w-10"></th>
            </tr>
        </thead>
        <tbody>
            <tr tabindex="0" @click="emits('select', asset.id); toggleSelect(asset.id)" v-for="asset in filteredAssets" :key="id" class="group cursor-pointer hover:bg-gray-50">
                <td class="text-center">
                    <AppCheckbox :class="selectedAssets.includes(asset.id) ? 'opacity-100 border-0' : 'opacity-0'" class="m-auto opacity-0 group-hover:opacity-100 group-focus-within:opacity-100" :modelValue="selectedAssets.includes(asset.id)" :id="asset.id" @select="toggleSelect(asset.id)"/>
                </td>
                <td><img class="aspect-square object-contain" :src="asset.image_path" :alt="asset.description"/></td>
                <td>
                    <div class="text-base flex items-center gap-2">
                        <span class="group-hover:text-theme-orange group-focus-within:text-theme-orange">{{ getFileName(asset) }}</span>
                        <a download :href="asset.image_path" class="h-10 w-10 text-theme-orange inline-grid place-content-center rounded-sm opacity-0 hover:bg-gray-200 group-hover:opacity-100 group-focus-within:opacity-100"><AppDownloadIcon/></a>
                    </div>
                </td>
                <td>
                    <button @click.stop="" class="cursor-pointer">
                         <AppFavouriteIcon :rowId="asset.id" :id="asset.id" :favourited="Boolean(asset.favourited)"/>
                    </button>
                </td>
                <td class="uppercase">{{ asset.file_type }}</td>
                <td>{{ formatBytes(asset.file_size) }}</td>
                <td>{{ formatDate(asset.updated_at) }}</td>
                <td>
                    <button class="opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 w-10 h-10 rounded-sm inline-grid place-items-center hover:bg-gray-200">
                        <AppMenuDotsIcon/>
                    </button>
                </td>
            </tr>
        </tbody>
    </table>

    <div class="flex flex-col gap-2" v-else>
        <div class="flex justify-between pb-2 border-b border-gray-300">
            <div class="inline-flex gap-2 items-center">
                <AppCheckbox></AppCheckbox>
                <label class="text-sm font-medium" for="selectAll">Select All</label>
            </div>
            <div class="inline-flex gap-2 items-center">
                <label class="text-sm" for="sort">Sort:</label>
                <div class="inline-flex gap-2 items-center relative">
                    <select id="sort" class="appearance-none relative pr-5 text-sm">
                        <option value="A-Z">Alphabetical A-Z</option>
                        <option value="Z-A">Alphabetical Z-A</option>
                    </select>
                    <AppChevronIcon class="absolute right-0 rotate-90"/>
                </div>
            </div>
           
        </div>
         <div class="grid grid-cols-3 gap-4 mt-2">
                <div tabIndex="0" @click="emits('select', asset.id); toggleSelect(asset.id)" v-for="asset in filteredAssets" :class="[
                    'cursor-pointer flex flex-col w-full justify-between transition',
                    highlightAsset(asset.id)]" class="cursor-pointer hover:border-gray-400 flex flex-col w-full justify-between border border-gray-300 ">
                     <div class="flex flex-row justify-between items-center text-white gap-4 p-3 pb-0" >
                        <AppCheckbox :class="selectedAssets.includes(asset.id) ? 'opacity-100' : ''" :modelValue="selectedAssets.includes(asset.id)" :id="asset.id" @select="toggleSelect(asset.id)"/>
                        <button  class="cursor-pointer inline-flex text-gray-600 items-center"><AppFavouriteIcon :rowId="asset.id" :favourited="Boolean(asset.favourited)" :showByDefault="true"/></button>
                        <a class="text-theme-orange cursor-pointer " :href="asset.image_path" download><AppDownloadIcon/></a>
                        <button class="ml-auto w-10 h-10 rounded-sm inline-grid place-items-center hover:bg-gray-200">
                            <AppMenuDotsIcon/>
                        </button>
                    </div>
                    <div class="flex justify-center group w-full relative p-4">
                        <img class="w-full max-w-60  m-auto aspect-square object-contain" :src="asset.image_path" :alt="asset.description"/>
                        <button @click.stop="openLightbox(asset)" class="group-hover:opacity-100 opacity-0 cursor-pointer absolute z-1 grid place-items-center top-0 left-0 h-full w-full">
                            <AppImageEnlargeIcon class="h-8 w-8"/>
                        </button>
                    </div>
                    <div class="w-full text-left bg-gray-100 flex flex-col p-3">
                        <h3 class="text-normal capitalize">{{ asset.image_name || asset.image_path.split("/").pop() }}</h3>
                        <div class="flex text-xs text-gray-500 flex-wrap gap-3">
                            <p>{{ asset.image_dimensions.width }} x {{ asset.image_dimensions.height }}</p>
                            <p>{{ formatBytes(asset.file_size) }}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        
        <component
            :is="lightboxComponent"
            v-if="lightboxComponent"
            :asset="activeAsset"
            @select="activeAsset = null"
        />


</template>

<style scoped lang="scss">
    tr {
        border-top: 1px solid text-gray-400;
        border-bottom: 1px solid var(--color-gray-300);
        td {
            padding: 16px;
            font-size: var(--text-xs);
        }

        th {
            padding: 8px 16px;
            font-size: var(--text-xs);
            
            span {
                font-weight: var(--font-weight-medium);
                display: flex;
                gap: calc(var(--spacing) * 2);
            }
        }
    }
</style>