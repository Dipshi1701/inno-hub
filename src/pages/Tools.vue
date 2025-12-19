<template>
  <div>
    <div class="mb-6">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 class="text-2xl sm:text-3xl font-bold text-slate-900 mb-1">AI Tools</h2>
          <p class="text-sm text-slate-500">Discover and access available AI tools</p>
        </div>
        <div class="flex items-center gap-3 w-full sm:w-auto">
          <div class="relative flex-1 sm:flex-initial sm:min-w-[300px]">
            <input 
              v-model="q" 
              placeholder="Search tools..." 
              class="w-full px-4 py-2.5 pl-10 bg-white border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-[#367AFF] focus:border-[#367AFF] transition-all" 
            />
            <img :src="SearchIcon" alt="" class="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
          </div>
          <div class="relative">
            <select
              v-model="selectedTagFilter"
              class="px-4 py-2.5 text-sm font-medium bg-white border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-[#367AFF] focus:border-[#367AFF] cursor-pointer appearance-none pr-10"
            >
              <option value="">All Status</option>
              <option v-for="tag in DB.tags" :key="tag" :value="tag">
                {{ tag }}
              </option>
            </select>
            <img :src="ChevronDownIcon" alt="" class="w-5 h-5 absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>
        </div>
      </div>

      <div class="text-sm text-slate-600 mb-4">
        Showing <span class="font-semibold text-slate-900">{{ filteredTools.length }}</span> of <span class="font-semibold text-slate-900">{{ totalAvailableTools }}</span> tools
      </div>
    </div>

    <div v-if="filteredTools.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <div 
        v-for="t in filteredTools" 
        :key="t.id" 
        class="bg-white rounded-xl p-5 border border-slate-200 hover:border-[#367AFF]/30 hover:shadow-lg transition-all duration-200 cursor-pointer group"
      >
        <div class="flex items-start justify-between mb-3">
          <h3 class="font-semibold text-slate-900 group-hover:text-[#367AFF] transition-colors pr-2">{{ t.name }}</h3>
          <span 
            class="text-xs px-2.5 py-1 rounded-full font-medium flex-shrink-0" 
            :class="getTagClasses(t.tag, true)"
          >
            {{ t.tag }}
          </span>
        </div>
        <p class="text-slate-600 text-sm mb-4 line-clamp-2">{{ t.desc }}</p>
        <div class="flex items-center pt-4 border-t border-slate-100">
          <div class="flex items-center gap-2 text-xs text-slate-500">
            <img :src="CheckIcon" alt="" class="w-4 h-4" />
            <span>Last audit: {{ formatDate(t.lastAudit) }}</span>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="text-center py-12 bg-white rounded-xl border border-slate-200">
      <img :src="EmptyStateIcon" alt="" class="w-16 h-16 mx-auto mb-4 text-slate-300" />
      <h3 class="text-lg font-semibold text-slate-900 mb-2">No tools found</h3>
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
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import store from '@/store/store'
import { DB } from '@/data/db'
import SearchIcon from '@/assets/icons/search.svg'
import ChevronDownIcon from '@/assets/icons/chevron-down.svg'
import CheckIcon from '@/assets/icons/check.svg'
import EmptyStateIcon from '@/assets/icons/empty-state.svg'

const route = useRoute()
const q = ref('')
const selectedTagFilter = ref('')

// Read search query from URL on mount
onMounted(() => {
  if (route.query.search) {
    q.value = route.query.search
  }
})

const isTrainer = computed(() => {
  const role = store.state.user?.role || ''
  return role === 'Trainer' || role === 'Enablement'
})

const allowedTags = computed(() => {
  let allowed = store.visibleTags()
  if (isTrainer.value) {
    allowed = ['Approved']
  }
  return allowed
})

const availableTools = computed(() => {
  return DB.tools.filter(t => allowedTags.value.includes(t.tag))
})

const totalAvailableTools = computed(() => availableTools.value.length)


const filteredTools = computed(() => {
  let filtered = availableTools.value

  if (q.value.trim()) {
    const searchLower = q.value.toLowerCase()
    filtered = filtered.filter(t => 
      t.name.toLowerCase().includes(searchLower) || 
      t.desc.toLowerCase().includes(searchLower)
    )
  }

  if (selectedTagFilter.value) {
    filtered = filtered.filter(t => t.tag === selectedTagFilter.value)
  }

  return filtered
})

const hasActiveFilters = computed(() => {
  return selectedTagFilter.value !== ''
})

const getTagClasses = (tag, isActive = false) => {
  const baseClasses = {
    'Approved': isActive ? 'bg-green-100 text-green-800 border-green-200' : 'bg-green-50 text-green-700 border-green-200',
    'In Review': isActive ? 'bg-yellow-100 text-yellow-800 border-yellow-200' : 'bg-yellow-50 text-yellow-700 border-yellow-200',
    'Internal Only': isActive ? 'bg-blue-100 text-blue-800 border-blue-200' : 'bg-blue-50 text-blue-700 border-blue-200',
    'Restricted': isActive ? 'bg-red-100 text-red-800 border-red-200' : 'bg-red-50 text-red-700 border-red-200',
    'Legacy': isActive ? 'bg-slate-100 text-slate-800 border-slate-200' : 'bg-slate-50 text-slate-700 border-slate-200',
    'Experimental': isActive ? 'bg-purple-100 text-purple-800 border-purple-200' : 'bg-purple-50 text-purple-700 border-purple-200'
  }
  return baseClasses[tag] || 'bg-slate-100 text-slate-800 border-slate-200'
}

const clearFilters = () => {
  selectedTagFilter.value = ''
  q.value = ''
}

const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}
</script>
