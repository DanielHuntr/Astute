<script setup>
    const props = defineProps({
        label: { type: String, required: true },
    })
</script>
<template>
    <button class="cursor-pointer gap-2 inline-flex items-center text-sm font-semibold border border-gray-300 px-4 py-2 text-gray-400 hover:text-theme-orange hover:border-theme-orange">
        <span class="h-4 w-4 inline-grid place-content-center">
            <slot name="icon"></slot>
        </span>
        <span>{{ props.label }}</span>
    </button>
</template>
<style></style>