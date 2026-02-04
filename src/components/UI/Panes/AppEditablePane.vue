<script setup>
    import AppEditIcon from '../Icons/AppEditIcon.vue';
    const props = defineProps({
        label: { type: String, required: true }
    })
</script>
<template>
    <div class="flex flex-col gap-2 py-6 border-b border-b-gray-300">
        <h3 class="flex gap-2 items-center">
            <span class="font-bold text-sm">{{props.label}}</span>
            <button class="text-gray-400 hover:text-gray-600 cursor-pointer">
                <AppEditIcon />
            </button>
        </h3>
        <slot></slot>
    </div>
</template>