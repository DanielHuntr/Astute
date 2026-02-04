<script setup>
    import AppEditablePane from '../UI/Panes/AppEditablePane.vue';
    import AppTags from '../UI/Tags/AppTags.vue';

    const props = defineProps({
        tags: { type: Array },
        urls: { type: Array }
    })

</script>
<template>

    <AppEditablePane label="Project Description">
        <textarea class="resize-none text-sm" rows="5">There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.</textarea>
    </AppEditablePane>

    <AppEditablePane label="Project Tags">
        <AppTags :tags="props.tags" @remove="removeTagById"></AppTags>
    </AppEditablePane>

    <AppEditablePane label="Project URLs">
        <ul class="text-sm">
            <li v-for="url in props.urls" class="max-w-60 truncate hover:text-theme-orange">
                <a target="_blank" :href="url">{{ url }}</a>
            </li>
        </ul>
    </AppEditablePane>

    <div class="flex text-xs py-6 flex-col text-gray-400 gap-2">
        <p>Project Created: 01 Jan 2023 at 13:07</p>
        <p>Last Modified by: <br> You <br> 15 May 2025 at 17:32</p>
        <a href="/" class="underline hover:text-theme-orange hover:no-underline">Last Revision</a>
    </div>
</template>