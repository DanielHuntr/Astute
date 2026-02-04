<script setup>
import { computed } from 'vue';
import AppCheckmarkIcon from '../Icons/AppCheckmarkIcon.vue';
const props = defineProps({
  id: { type: [String, Number], required: true },
  label: { type: String, default: '' },
  modelValue: { type: Boolean, default: false }
})

    const emits = defineEmits(['select'])
    const onChange = (e) => {
        const checked = e.target.checked
        emits('update:modelValue', checked)
        emits('select', props.id)
        console.log(props.id)
    }

</script>
<template>  
    <div class="h-4 w-4 border rounded-sm border-gray-300 hover:border-gray-500">
        <input @change="onChange" :id="String(props.id)" :checked="modelValue" name="" type="checkbox" class="opacity-0 absolute h-0.5 w-0.5">
        <label v-if="modelValue" :for="String(props.id)" class="h-full grid place-content-center">
            <AppCheckmarkIcon/>
        </label>
    </div>
</template>