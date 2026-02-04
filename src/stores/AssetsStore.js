import { defineStore } from "pinia";
export const useAssetsStore = defineStore('AssetsStore', {
    state: () => {
        return {
            assets: []
        }
    },
    actions: {
        async fill() {
            const retrieve = await import("@/data/assets-array.js")
            this.assets = retrieve.assets

            const favourites = localStorage.getItem('favourites')

            if(favourites) {
                const favs = JSON.parse(favourites)

                this.assets.forEach(asset => {
                    const favouritedAsset = favs.find(f => f.id === asset.id)
                    if(favouritedAsset) {
                        asset.favourited = favouritedAsset.favourited
                    }
                })
            }

            return this.assets
        },
        toggleFavourite(id) {
            const asset = this.assets.find(a => a.id === id)
            if(!asset) return
            asset.favourited = !asset.favourited

            localStorage.setItem('favourites', JSON.stringify(this.assets))
        }
    }
})