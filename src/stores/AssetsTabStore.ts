import { defineStore } from 'pinia'
type Tab = 'active' | 'archived'

export const useTabsStore = defineStore('tabs', {
    state: () => ({
        activeTab: 'active' as Tab,
    }),

    actions: {
        loadTab() {
            const saved = localStorage.getItem('activeTab')

            if(saved === 'active' || saved === 'archived') {
                this.activeTab = saved
            }
        },
        setTab(tab: Tab) {
            this.activeTab = tab
            localStorage.setItem('activeTab', tab)
        }
    }
})