<script setup>
  import { computed } from 'vue'
  import {useAssetsStore} from '@/stores/AssetsStore.js'
  const props = defineProps({
    showByDefault: { type: Boolean, default: false },
    favourited: { type: Boolean, default: false },
    rowId: { type: [String, Number], default: 0},
  })

      const assetStore = useAssetsStore()

    const FavouriteAssetRow = (rowId) => {
        console.log(rowId)
        assetStore.toggleFavourite(rowId)
    }


  const styles = computed(() => {
    if(props.showByDefault && props.favourited) {
      return 'text-theme-orange opacity-100'
    } 
    else if (props.showByDefault && !props.favourited) {
      return 
    }
    else {
      return props.favourited ? 'text-theme-orange opacity-100' : 'opacity-0 group-hover:opacity-100 group-focus-within:opacity-100'
    }
  })

  const emits = defineEmits(['select'])



</script>
<template>
      <svg :class="styles" @click="FavouriteAssetRow(rowId)" class="hover:scale-115 transition-transform relative inline-block" xmlns="http://www.w3.org/2000/svg" width="16" height="14" viewBox="0 0 16 14" fill="none">
          <path d="M11.8406 1C10.8281 1 9.875 1.4875 9.28125 2.30938L8.40625 3.51875C8.3125 3.65 8.1625 3.725 8 3.725C7.8375 3.725 7.6875 3.64688 7.59375 3.51875L6.71875 2.30938C6.125 1.4875 5.17188 1 4.15938 1C2.4125 1 1 2.41563 1 4.15938C1 5.87813 2.075 7.50625 3.24375 8.925C4.55937 10.525 6.1625 11.925 7.25938 12.7656C7.45312 12.9156 7.70937 13 8 13C8.29062 13 8.54375 12.9156 8.74063 12.7656C9.8375 11.9281 11.4406 10.525 12.7563 8.925C13.9219 7.50625 15 5.87813 15 4.15938C15 2.4125 13.5844 1 11.8406 1ZM8.46875 1.72187C9.25 0.640625 10.5062 0 11.8406 0C14.1375 0 16 1.8625 16 4.15938C16 6.26562 14.7 8.1375 13.5281 9.55937C12.15 11.2344 10.4875 12.6875 9.34688 13.5562C8.95938 13.85 8.48438 13.9969 8 13.9969C7.51562 13.9969 7.0375 13.8531 6.65312 13.5562C5.5125 12.6875 3.85 11.2344 2.47187 9.5625C1.3 8.1375 0 6.26562 0 4.15938C0 1.8625 1.8625 0 4.15938 0C5.49375 0 6.75 0.640625 7.53125 1.72187L8 2.36875L8.46875 1.72187Z" fill="currentColor"/>
      </svg>
</template>