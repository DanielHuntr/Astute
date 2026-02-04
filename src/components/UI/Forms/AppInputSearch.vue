<script setup>
import AppSearchIcon from '../Icons/AppSearchIcon.vue';

    const props = defineProps({
        placeholder: { type: String, required: true }
    })

    const model = defineModel()

</script>
<template>
    <div class="flex lg:w-full lg:max-w-[50ch] sm:w-full ml-auto relative ">
        <input v-model="model" class="h-[41.5px] rounded-full indent-12 w-full text-sm text-gray-00 font-semibold border border-gray-300 py-2 hover:border-gray-400" type="text" :placeholder="props.placeholder"/>
        <span class="absolute top-1/2 -translate-y-1/2 left-4">
            <AppSearchIcon class="stroke-gray-600"/>
        </span>
    </div>
</template>
<style scoped></style>