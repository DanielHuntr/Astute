<script setup>
    const props = defineProps({
        page: { type: String, required: true },
        background: { type: String, default: './assets/images/banner.png'}
    })
</script>
<template>
    <div id="header" class="flex w-full">
        <div :style="{backgroundImage: `url('${props.background}')`}" class="flex text-white p-8 w-full h-31.5 bg-center bg-no-repeat bg-cover">
        <h1 class="text-3xl flex gap-4 items-center"><span class="font-regular uppercase">Asset Manager</span>
        <span>|</span> 
        <span class="font-light">{{ props.page }}</span></h1>
    </div>
  </div>
</template>
<style scoped></style>