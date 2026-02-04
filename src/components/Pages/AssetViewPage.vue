<script setup>
    import {ref, watch} from 'vue'

    import AppPageHeader from '../Page/AppPageHeader.vue';
    import AppPageBody from '../Page/AppPageBody.vue';
    import AppPageSidePanel from '../Page/AppPageSidePanel.vue';
    import AppTabs from '../UI/Tabs/AppTabs.vue';
    import AppTab from '../UI/Tabs/AppTab.vue';
    import AppBreadcrumbs from '../UI/Crumbs/AppBreadcrumbs.vue';
    import AppBreadCrumb from '../UI/Crumbs/AppBreadCrumb.vue';

    import AppPrimaryButton from '../UI/Buttons/AppPrimaryButton.vue';
    import AssetView from '../Views/AssetView.vue';
 
    import { storeToRefs } from 'pinia';
    import { useTabsStore } from '@/stores/AssetsTabStore';
    import AssetProjectPanel from '../Views/AssetProjectPanel.vue';
    import AppPlusIcon from '../UI/Icons/AppPlusIcon.vue';
    import AppMenuDotsIcon from '../UI/Icons/AppMenuDotsIcon.vue';

    const tabsStore = useTabsStore()
    const { activeTab } = storeToRefs(tabsStore)

    const assetSelected = ref()

</script>
<template>
    <AppPageHeader page="Projects"/>
    <div class="flex w-full">
        <AppPageBody>
            <div class="flex flex-wrap items-center justify-between gap-2">
                <h2 class="text-2xl font-medium">Astute Manager Pro Projects</h2>
                <AppPrimaryButton label="New Project">
                    <template #icon><AppPlusIcon/></template>
                </AppPrimaryButton>
            </div>

            <AppTabs v-model="activeTab">
                <AppTab value="active" label="Active Projects"/>
                <AppTab value="archived" label="Archived Projects"/>
            </AppTabs>

            <AppBreadcrumbs>
                <AppBreadCrumb label="Active Projects" slug="/"/>
                <AppBreadCrumb label="Quasar Branding" slug="/"/>
                <AppBreadCrumb label="2025 Images" slug="/"/>
            </AppBreadcrumbs>

            <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h3 class="text-2xl font-medium">Locations</h3>
                <button class="w-10 h-10 rounded-sm inline-grid cursor-pointer  place-items-center hover:bg-gray-200">
                    <AppMenuDotsIcon/>
                </button>
            </div>

            <AssetView @select="assetSelected = $event" />
        </AppPageBody>
        <AppPageSidePanel>

            <AssetProjectPanel :assetId="assetSelected"></AssetProjectPanel>

        </AppPageSidePanel>
    </div>
</template>
<style scoped></style>