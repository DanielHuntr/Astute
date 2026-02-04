<script setup>
    const props = defineProps({
        label: { type: String, required: true },
    })
</script>
<template>
    <button :class="style" class="cursor-pointer gap-2 inline-flex items-center text-sm font-semibold border px-6 py-2 bg-theme-orange text-white hover:text-theme-orange hover:b-theme-orange hover:bg-transparent">
         <span class="h-4 w-4 inline-grid place-content-center">
            <slot name="icon"></slot>
        </span>
        <span>{{ props.label }}</span>
    </button>
</template>
<style></style>