<script setup>
    import AppChevronIcon from '../Icons/AppChevronIcon.vue';
    const props = defineProps({
        label: { type: String, required: true },
        slug: { type: String, required: true }
    })
</script>
<template>
    <RouterLink :to="props.slug" class="inline-flex items-center gap-2 hover:text-theme-orange">
        <span class="text-xs">{{ props.label }}</span>
        <span>
            <AppChevronIcon class="stroke-gray-300" />
        </span>
    </RouterLink>
</template>