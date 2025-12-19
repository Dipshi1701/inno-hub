<template>
  <div>
    <div class="mb-6">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 class="text-2xl sm:text-3xl font-bold text-slate-900 mb-1">Demos</h2>
          <p class="text-sm text-slate-500">Explore AI demonstrations and use cases</p>
        </div>
        <div class="flex items-center gap-3 w-full sm:w-auto">
          <div class="relative flex-1 sm:flex-initial sm:min-w-[300px]">
            <input 
              v-model="searchQuery"
              type="text"
              placeholder="Search demos..." 
              class="w-full px-4 py-2.5 pl-10 bg-white border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-[#367AFF] focus:border-[#367AFF] transition-all" 
            />
            <img :src="SearchIcon" alt="" class="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
          </div>
          <div class="relative">
            <select
              v-model="typeFilter"
              class="px-4 py-2.5 text-sm font-medium bg-white border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-[#367AFF] focus:border-[#367AFF] cursor-pointer appearance-none pr-10"
            >
              <option value="">All Types</option>
              <option v-for="type in demoTypes" :key="type" :value="type">
                {{ type }}
              </option>
            </select>
            <img :src="ChevronDownIcon" alt="" class="w-5 h-5 absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>
        </div>
      </div>

      <div class="text-sm text-slate-600 mb-4">
        Showing <span class="font-semibold text-slate-900">{{ filteredDemos.length }}</span> of <span class="font-semibold text-slate-900">{{ demos.length }}</span> demos
      </div>
    </div>

    <div v-if="filteredDemos.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <div 
        v-for="demo in filteredDemos" 
        :key="demo.id" 
        class="bg-white rounded-xl p-5 border border-slate-200 hover:border-[#367AFF]/30 hover:shadow-lg transition-all duration-200 cursor-pointer group"
      >
        <div class="mb-3">
          <h3 class="font-semibold text-slate-900 group-hover:text-[#367AFF] transition-colors mb-2">{{ demo.title }}</h3>
          <span 
            class="inline-block text-xs px-2.5 py-1 rounded-full font-medium"
            :class="getTypeClasses(demo.type)"
          >
            {{ demo.type }}
          </span>
        </div>
        <div class="pt-4 border-t border-slate-100">
          <p class="text-xs text-slate-500 mb-1">Guardrails</p>
          <p class="text-sm text-slate-700">{{ demo.guardrails }}</p>
        </div>
      </div>
    </div>

    <div v-else class="text-center py-12 bg-white rounded-xl border border-slate-200">
      <img :src="EmptyStateIcon" alt="" class="w-16 h-16 mx-auto mb-4 text-slate-300" />
      <h3 class="text-lg font-semibold text-slate-900 mb-2">No demos found</h3>
      <p class="text-sm text-slate-500 mb-4">Try adjusting your filters or search query</p>
      <button
        v-if="hasActiveFilters"
        @click="clearFilters"
        class="px-4 py-2 text-sm font-medium text-[#367AFF] hover:bg-[#367AFF]/10 rounded-lg transition-colors"
      >
        Clear all filters
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { DB } from '@/data/db'
import SearchIcon from '@/assets/icons/search.svg'
import ChevronDownIcon from '@/assets/icons/chevron-down.svg'
import EmptyStateIcon from '@/assets/icons/empty-state.svg'

const demos = DB.demos
const searchQuery = ref('')
const typeFilter = ref('')

const demoTypes = computed(() => {
  const types = [...new Set(demos.map(d => d.type))]
  return types
})

const filteredDemos = computed(() => {
  let filtered = demos

  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(d => 
      d.title.toLowerCase().includes(query) || 
      d.type.toLowerCase().includes(query) ||
      d.guardrails.toLowerCase().includes(query)
    )
  }
  
  if (typeFilter.value) {
    filtered = filtered.filter(d => d.type === typeFilter.value)
  }

  return filtered
})

const hasActiveFilters = computed(() => {
  return typeFilter.value !== '' || searchQuery.value.trim() !== ''
})

const getTypeClasses = (type) => {
  const typeMap = {
    'Pharma use case': 'bg-blue-100 text-blue-800',
    'Compliance': 'bg-yellow-100 text-yellow-800',
    'Contact Center': 'bg-green-100 text-green-800'
  }
  return typeMap[type] || 'bg-slate-100 text-slate-800'
}

const clearFilters = () => {
  typeFilter.value = ''
  searchQuery.value = ''
}
</script>
