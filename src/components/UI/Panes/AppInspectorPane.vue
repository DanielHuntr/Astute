<script setup>
    import AppSparklesIcon from '../Icons/AppSparklesIcon.vue';

    const props = defineProps({
        label: { type: String },
        showActionLabel: { type: Boolean, default: true }
    })
</script>
<template>
    <div class="flex flex-col gap-2 py-6 border-b pb-6 border-gray-300">
        <div class="flex justify-between gap-2 items-center">
            <h3 class=" text-sm font-bold">{{ props.label }}</h3>
                <button class="cursor-pointer flex items-center gap-1 hover:text-theme-orange text-gray-500">
                    <span v-if="props.showActionLabel" class="text-xs">Add {{ props.label }}...</span>
                    <slot name="icon"></slot>
                </button>
            </div>
            <slot name="content">
               
            </slot>
        </div>
</template>