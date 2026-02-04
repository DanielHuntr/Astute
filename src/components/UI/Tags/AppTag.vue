<script setup>
    import AppXIcon from '../Icons/AppXIcon.vue';

    const props = defineProps({
        label: { type: String, required: true },
        id: { type: [String, Number] }
    })

</script>
<template>
    <button class="rounded-full inline-flex items-center text-xs capitalize text-center px-4 py-2 bg-gray-200 gap-2 hover:bg-gray-300 cursor-pointer">
        {{ props.label }}
        <span><AppXIcon/></span>
    </button>
</template>