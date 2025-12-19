<template>
  <div class="min-h-screen bg-white flex overflow-x-hidden max-w-full">
    <aside class="hidden md:flex md:flex-col md:w-64 md:fixed md:inset-y-0 md:left-0 bg-[#f9fafb] border-r border-slate-200 z-30">
      <div class="flex flex-col h-full">
        <div class="p-6 border-b border-slate-200">
          <img src="../assets/logo.svg" alt="Alphanumeric Logo" class="h-10 w-auto" />
        </div>
        
        <nav class="flex-1 overflow-y-auto p-6">
          <div class="mb-6">
            <div class="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">MENU</div>
            <div class="space-y-1">
              <button 
                v-for="l in menuLinks" 
                :key="l.path" 
                @click="go(l.path)"
                :class="[
                  'w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all flex items-center gap-3 group',
                  route.path === l.path 
                    ? 'bg-[#367AFF]/10 text-[#367AFF]' 
                    : 'text-slate-700 hover:bg-[#367AFF]/10 hover:text-[#367AFF]'
                ]"
              >
                <div :class="[
                  'w-8 h-8 rounded-lg flex items-center justify-center transition-colors',
                  route.path === l.path 
                    ? 'bg-[#367AFF]' 
                    : 'bg-slate-100 group-hover:bg-[#367AFF]'
                ]">
                  <img :src="l.icon" alt="" :class="[
                    'w-4 h-4 transition-all',
                    route.path === l.path 
                      ? 'brightness-0 invert' 
                      : 'opacity-60 group-hover:opacity-100 group-hover:brightness-0 group-hover:invert'
                  ]" />
                </div>
                {{ l.name }}
              </button>
            </div>
          </div>
          
          <div>
            <div class="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">OTHERS</div>
            <div class="space-y-1">
              <button 
                v-for="l in otherLinks" 
                :key="l.path" 
                @click="go(l.path)"
                :class="[
                  'w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all flex items-center gap-3 group',
                  route.path === l.path 
                    ? 'bg-[#367AFF]/10 text-[#367AFF]' 
                    : 'text-slate-700 hover:bg-[#367AFF]/10 hover:text-[#367AFF]'
                ]"
              >
                <div :class="[
                  'w-8 h-8 rounded-lg flex items-center justify-center transition-colors',
                  route.path === l.path 
                    ? 'bg-[#367AFF]' 
                    : 'bg-slate-100 group-hover:bg-[#367AFF]'
                ]">
                  <img :src="l.icon" alt="" :class="[
                    'w-4 h-4 transition-all',
                    route.path === l.path 
                      ? 'brightness-0 invert' 
                      : 'opacity-60 group-hover:opacity-100 group-hover:brightness-0 group-hover:invert'
                  ]" />
                </div>
                {{ l.name }}
              </button>
            </div>
          </div>
        </nav>
      </div>
    </aside>
    
    <div class="flex-1 flex flex-col md:ml-64">
      <header class="fixed px-3 sm:px-4 md:px-6 py-4 min-h-[89px] border-b border-slate-200 flex items-center justify-between top-0 z-40 left-0 right-0 md:left-64 bg-white">
        <div class="flex items-center gap-3 md:hidden">
          <img src="../assets/logo.svg" alt="Alphanumeric Logo" class="h-10 w-auto" />
        </div>
        
        <div class="flex items-center gap-2 md:hidden">
          <div v-if="store.state.user" class="relative notification-dropdown-container z-50">
            <button 
              @click.stop="notificationOpen = !notificationOpen"
              class="p-2 rounded-lg hover:bg-[#367AFF]/10 hover:text-[#367AFF] relative"
            >
              <img :src="BellIcon" alt="" class="w-5 h-5 text-slate-600" />
              <span 
                v-if="unreadCount > 0"
                class="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white text-[10px] font-semibold rounded-full flex items-center justify-center"
              >
                {{ unreadCount > 9 ? '9+' : unreadCount }}
              </span>
            </button>
            
              <div 
                v-if="notificationOpen"
                class="fixed right-0 left-0 top-[88px] w-full bg-white rounded-t-xl shadow-lg border border-slate-200 z-[100] h-[400px] flex flex-col"
              >
              <div class="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
                <h3 class="text-sm font-semibold text-slate-900">Notifications</h3>
                <div class="flex items-center gap-2">
                  <button
                    v-if="unreadCount > 0"
                    @click="markAllAsRead"
                    class="text-xs text-[#367AFF] hover:text-[#367AFF]/80 font-medium"
                  >
                    Mark all as read
                  </button>
                  <button
                    @click="notificationOpen = false"
                    class="p-1 rounded-lg hover:bg-slate-100"
                    aria-label="Close notifications"
                  >
                    <img :src="XIcon" alt="" class="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div class="overflow-y-auto flex-1">
                <div v-if="filteredNotifications.length === 0" class="px-4 py-8 text-center">
                  <img :src="BellIcon" alt="" class="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p class="text-sm text-slate-500">No notifications</p>
                </div>
                
                <div v-else class="divide-y divide-slate-100">
                  <button
                    v-for="notification in filteredNotifications"
                    :key="notification.id"
                    @click="handleNotificationClick(notification)"
                    :class="[
                      'w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors',
                      !notification.read ? 'bg-blue-50/50' : ''
                    ]"
                  >
                    <div class="flex items-start gap-3">
                      <div :class="[
                        'w-2 h-2 rounded-full mt-2 flex-shrink-0',
                        notification.read ? 'bg-transparent' : 'bg-[#367AFF]'
                      ]"></div>
                      <div class="flex-1 min-w-0">
                        <div class="flex items-start justify-between gap-2 mb-1">
                          <p class="text-sm font-medium text-slate-900">{{ notification.title }}</p>
                          <span class="text-xs text-slate-400 whitespace-nowrap">{{ formatTime(notification.time) }}</span>
                        </div>
                        <p class="text-xs text-slate-600 line-clamp-2">{{ notification.message }}</p>
                        <span 
                          v-if="notification.type"
                          :class="[
                            'inline-block mt-2 px-2 py-0.5 text-xs font-medium rounded',
                            notification.type === 'info' ? 'bg-blue-100 text-blue-700' :
                            notification.type === 'success' ? 'bg-green-100 text-green-700' :
                            notification.type === 'warning' ? 'bg-yellow-100 text-yellow-700' :
                            notification.type === 'error' ? 'bg-red-100 text-red-700' :
                            'bg-slate-100 text-slate-700'
                          ]"
                        >
                          {{ notification.category }}
                        </span>
                      </div>
                    </div>
                  </button>
                </div>
              </div>
              
              <div v-if="filteredNotifications.length > 0" class="px-4 py-3 border-t border-slate-200">
                <button
                  @click="go('/notifications'); notificationOpen = false"
                  class="w-full text-center text-sm text-[#367AFF] hover:text-[#367AFF]/80 font-medium"
                >
                  View all notifications
                </button>
              </div>
            </div>
          </div>
          
          <button
            v-if="store.state.user && allLinks.length > 0"
            @click="menuOpen = !menuOpen"
            class="p-2 rounded-xl text-primary-color focus:outline-none focus:ring-2 focus:ring-primary-color"
            aria-label="Toggle menu"
          >
            <img :src="!menuOpen ? MenuIcon : XIcon" alt="" class="w-6 h-6" />
          </button>
        </div>
        
        <div class="hidden md:flex flex-1 max-w-md mx-4">
          <div class="relative w-full">
            <input 
              type="text" 
              placeholder="Search" 
              class="w-full px-4 py-2.5 pl-10 bg-white border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-[#367AFF] focus:border-[#367AFF] transition-all"
            />
            <img :src="SearchIcon" alt="" class="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
          </div>
        </div>
        
        <div class="hidden md:flex items-center gap-4"> 
          <div v-if="store.state.user" class="relative notification-dropdown-container z-50">
            <button 
              @click.stop="notificationOpen = !notificationOpen"
              class="p-2 rounded-lg hover:bg-[#367AFF]/10 hover:text-[#367AFF] relative"
            >
              <img :src="BellIcon" alt="" class="w-6 h-6 text-slate-600" />
              <span 
                v-if="unreadCount > 0"
                class="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-xs font-semibold rounded-full flex items-center justify-center"
              >
                {{ unreadCount > 9 ? '9+' : unreadCount }}
              </span>
            </button>
            
            <div 
              v-if="notificationOpen"
              class="absolute right-0 mt-2 w-96 bg-white rounded-xl shadow-lg border border-slate-200 z-[100] max-h-[600px] flex flex-col"
            >
              <div class="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
                <h3 class="text-sm font-semibold text-slate-900">Notifications</h3>
                <button
                  v-if="unreadCount > 0"
                  @click="markAllAsRead"
                  class="text-xs text-[#367AFF] hover:text-[#367AFF]/80 font-medium"
                >
                  Mark all as read
                </button>
              </div>
              
              <div class="overflow-y-auto flex-1 max-h-[400px]">
                <div v-if="filteredNotifications.length === 0" class="px-4 py-8 text-center">
                  <img :src="BellIcon" alt="" class="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p class="text-sm text-slate-500">No notifications</p>
                </div>
                
                <div v-else class="divide-y divide-slate-100">
                  <button
                    v-for="notification in filteredNotifications"
                    :key="notification.id"
                    @click="handleNotificationClick(notification)"
                    :class="[
                      'w-full text-left px-4 py-3 hover:bg-slate-50 transition-colors',
                      !notification.read ? 'bg-blue-50/50' : ''
                    ]"
                  >
                    <div class="flex items-start gap-3">
                      <div :class="[
                        'w-2 h-2 rounded-full mt-2 flex-shrink-0',
                        notification.read ? 'bg-transparent' : 'bg-[#367AFF]'
                      ]"></div>
                      <div class="flex-1 min-w-0">
                        <div class="flex items-start justify-between gap-2 mb-1">
                          <p class="text-sm font-medium text-slate-900">{{ notification.title }}</p>
                          <span class="text-xs text-slate-400 whitespace-nowrap">{{ formatTime(notification.time) }}</span>
                        </div>
                        <p class="text-xs text-slate-600 line-clamp-2">{{ notification.message }}</p>
                        <span 
                          v-if="notification.type"
                          :class="[
                            'inline-block mt-2 px-2 py-0.5 text-xs font-medium rounded',
                            notification.type === 'info' ? 'bg-blue-100 text-blue-700' :
                            notification.type === 'success' ? 'bg-green-100 text-green-700' :
                            notification.type === 'warning' ? 'bg-yellow-100 text-yellow-700' :
                            notification.type === 'error' ? 'bg-red-100 text-red-700' :
                            'bg-slate-100 text-slate-700'
                          ]"
                        >
                          {{ notification.category }}
                        </span>
                      </div>
                    </div>
                  </button>
                </div>
              </div>
              
              <div v-if="filteredNotifications.length > 0" class="px-4 py-3 border-t border-slate-200">
                <button
                  @click="go('/notifications')"
                  class="w-full text-center text-sm text-[#367AFF] hover:text-[#367AFF]/80 font-medium"
                >
                  View all notifications
                </button>
              </div>
            </div>
          </div>
          <div v-if="store.state.user" class="relative user-dropdown-container z-50">
            <button 
              @click.stop="userDropdownOpen = !userDropdownOpen"
              class="flex items-center gap-3 hover:opacity-80 transition-opacity"
            >
              <div class="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                <img :src="UserIcon" alt="" class="w-6 h-6 text-orange-600" />
              </div>
              <div class="text-sm text-left">
            <div class="font-medium text-slate-900">{{ store.state.user.name }}</div>
                <div class="text-xs text-slate-500">{{ store.state.user.role }}</div>
              </div>
              <img :src="ChevronDownIcon" alt="" :class="['w-5 h-5 text-slate-400 transition-transform', userDropdownOpen ? 'rotate-180' : '']" />
            </button>
            
            <div 
              v-if="userDropdownOpen"
              class="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-slate-200 py-2 z-[100]"
            >
              <div class="px-4 py-3 border-b border-slate-200">
                <div class="text-sm font-medium text-slate-900">{{ store.state.user.name }}</div>
                <div class="text-xs text-slate-500 mt-0.5">{{ store.state.user.role }}</div>
              </div>
              <button
                @click="logout"
                class="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors flex items-center gap-2"
              >
                <img :src="LogoutIcon" alt="" class="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>
      
      <div 
        v-if="menuOpen"
        class="md:hidden fixed top-0 right-0 h-full w-80 bg-white shadow-xl z-50 transform transition-transform duration-300 ease-in-out"
      >
        <div class="flex flex-col h-full">
          <div class="flex items-center justify-between p-6 border-b border-slate-200">
            <img src="../assets/logo.svg" alt="Alphanumeric Logo" class="h-8 w-auto" />
            <button 
              @click="menuOpen = false"
              class="p-2 rounded-xl text-primary-color hover:bg-[#367AFF]/10 hover:text-[#367AFF] focus:outline-none focus:ring-2 focus:ring-primary-color"
              aria-label="Close menu"
            >
              <img :src="XIcon" alt="" class="w-6 h-6" />
            </button>
          </div>

          <div class="px-6 pt-4 pb-4 border-b border-slate-200">
            <div class="relative">
              <input 
                type="text" 
                placeholder="Search" 
                class="w-full px-4 py-2.5 pl-10 bg-white border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-[#367AFF] focus:border-[#367AFF] transition-all"
              />
              <img :src="SearchIcon" alt="" class="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
            </div>
          </div>

          <nav class="flex-1 overflow-y-auto p-6">
            <div class="mb-6">
              <div class="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">MENU</div>
              <div class="space-y-1">
                <button 
                  v-for="l in menuLinks" 
                  :key="l.path" 
                  @click="go(l.path); menuOpen = false"
                  :class="[
                    'w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all flex items-center gap-3 group',
                    route.path === l.path 
                      ? 'bg-[#367AFF]/10 text-[#367AFF]' 
                      : 'text-primary-color hover:bg-[#367AFF]/10 hover:text-[#367AFF]'
                  ]"
                >
                  <div :class="[
                    'w-8 h-8 rounded-lg flex items-center justify-center transition-colors',
                    route.path === l.path 
                      ? 'bg-[#367AFF]' 
                      : 'bg-slate-100 group-hover:bg-[#367AFF]'
                  ]">
                    <img :src="l.icon" alt="" :class="[
                      'w-4 h-4 transition-all',
                      route.path === l.path 
                        ? 'brightness-0 invert' 
                        : 'opacity-60 group-hover:opacity-100 group-hover:brightness-0 group-hover:invert'
                    ]" />
                  </div>
                  {{ l.name }}
                </button>
              </div>
            </div>
            
            <div>
              <div class="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">OTHERS</div>
            <div class="space-y-1">
              <button 
                  v-for="l in otherLinks" 
                :key="l.path" 
                @click="go(l.path); menuOpen = false"
                  :class="[
                    'w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all flex items-center gap-3 group',
                    route.path === l.path 
                      ? 'bg-[#367AFF]/10 text-[#367AFF]' 
                      : 'text-primary-color hover:bg-[#367AFF]/10 hover:text-[#367AFF]'
                  ]"
              >
                <div :class="[
                  'w-8 h-8 rounded-lg flex items-center justify-center transition-colors',
                  route.path === l.path 
                    ? 'bg-[#367AFF]' 
                    : 'bg-slate-100 group-hover:bg-[#367AFF]'
                ]">
                  <img :src="l.icon" alt="" :class="[
                    'w-4 h-4 transition-all',
                    route.path === l.path 
                      ? 'brightness-0 invert' 
                      : 'opacity-60 group-hover:opacity-100 group-hover:brightness-0 group-hover:invert'
                  ]" />
                </div>
                {{ l.name }}
              </button>
              </div>
            </div>
          </nav>

          <div class="p-6 border-t border-slate-200">
            <div v-if="store.state.user" class="mb-4">
              <div class="text-sm font-medium text-primary-color">{{ store.state.user.name }}</div>
              <div class="text-xs text-secondary-color mt-1">{{ store.state.user.role }}</div>
            </div>
            <button 
              v-if="store.state.user" 
              @click="logout" 
              class="btn w-full bg-[#367AFF] text-white hover:bg-[#367AFF]/80 rounded-xl px-4 py-2 hover:bg-[#367AFF]/80 font-medium"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      <main class="relative p-3 sm:p-4 md:p-6 mt-[88px] md:mt-[88px] overflow-x-hidden max-w-full">
        <router-view /> 
    </main>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, onMounted, onBeforeUnmount } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import store from '../store/store'

import HomeIcon from '../assets/icons/home.svg'
import ToolsIcon from '../assets/icons/tools.svg'
import DemosIcon from '../assets/icons/demos.svg'
import ComplianceIcon from '../assets/icons/compliance.svg'
import TrainingIcon from '../assets/icons/training.svg'
import AccessIcon from '../assets/icons/access.svg'
import ReportIcon from '../assets/icons/report.svg'
import AccountsIcon from '../assets/icons/accounts.svg'
import HelpIcon from '../assets/icons/help.svg'
import SearchIcon from '../assets/icons/search.svg'
import BellIcon from '../assets/icons/bell.svg'
import UserIcon from '../assets/icons/user.svg'
import ChevronDownIcon from '../assets/icons/chevron-down.svg'
import LogoutIcon from '../assets/icons/logout.svg'
import MenuIcon from '../assets/icons/menu.svg'
import XIcon from '../assets/icons/x.svg'

const router = useRouter()
const route = useRoute()
const menuOpen = ref(false)
const userDropdownOpen = ref(false)
const notificationOpen = ref(false)

function go(p) { 
  router.push(p) 
}

function logout() { 
  store.logout()
  router.push('/')
  userDropdownOpen.value = false
}

const handleClickOutside = (event) => {
  if (userDropdownOpen.value && !event.target.closest('.user-dropdown-container')) {
    userDropdownOpen.value = false
  }
  if (notificationOpen.value && !event.target.closest('.notification-dropdown-container')) {
    notificationOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside)
})

const userRole = computed(() => {
  return store.state.user?.role || ''
})

const isBasicUser = computed(() => userRole.value === 'Basic User' || userRole.value === 'Basic')
const isManager = computed(() => userRole.value === 'Manager')
const isAdmin = computed(() => userRole.value === 'Admin' || userRole.value === 'Administrator')
const isComplianceOfficer = computed(() => userRole.value === 'Compliance Officer' || userRole.value === 'Compliance')
const isTrainer = computed(() => userRole.value === 'Trainer' || userRole.value === 'Enablement')
const isRND = computed(() => userRole.value === 'R&D' || userRole.value === 'R&D / Innovation' || userRole.value === 'Innovation')
const isITOps = computed(() => userRole.value === 'IT Operations' || userRole.value === 'IT Ops')

const menuLinks = computed(() => {
  if(!store.state.user) return []
  
  const items = [
    { 
      name: 'Home', 
      path: '/dashboard', 
      icon: HomeIcon, 
      accessName: 'Dashboard',
      showForRoles: ['all']
    },
    { 
      name: 'Tools', 
      path: '/tools', 
      icon: ToolsIcon, 
      accessName: 'Tools',
      showForRoles: ['all']
    },
    { 
      name: 'Demos', 
      path: '/demos', 
      icon: DemosIcon, 
      accessName: 'Demos',
      showForRoles: ['Manager', 'Admin', 'Trainer', 'R&D', 'IT Operations']
    },
    { 
      name: 'Compliance', 
      path: '/compliance', 
      icon: ComplianceIcon, 
      accessName: 'Compliance',
      showForRoles: ['Manager', 'Admin', 'Compliance Officer', 'IT Operations']
    },
    { 
      name: 'Training', 
      path: '/training', 
      icon: TrainingIcon, 
      accessName: 'Training',
      showForRoles: ['Basic User', 'Manager', 'Admin', 'Trainer', 'R&D']
    },
  ]
  
  return items.filter(i => {
    if (!store.canAccess(i.accessName)) return false
    
    if (i.showForRoles.includes('all')) return true
    
    if (isBasicUser.value && i.showForRoles.includes('Basic User')) return true
    if (isManager.value && i.showForRoles.includes('Manager')) return true
    if (isAdmin.value && i.showForRoles.includes('Admin')) return true
    if (isComplianceOfficer.value && i.showForRoles.includes('Compliance Officer')) return true
    if (isTrainer.value && i.showForRoles.includes('Trainer')) return true
    if (isRND.value && i.showForRoles.includes('R&D')) return true
    if (isITOps.value && i.showForRoles.includes('IT Operations')) return true
    
    return false
  })
})

const otherLinks = computed(() => {
  if(!store.state.user) return []
  
  const items = [
    { 
      name: 'Request Access', 
      path: '/access', 
      icon: AccessIcon,
      accessName: 'Access',
      showForRoles: ['Basic User', 'Manager', 'Admin']
    },
    { 
      name: 'Report Compliance issue', 
      path: '/compliance/report', 
      icon: ReportIcon,
      accessName: null,
      showForRoles: ['all']
    },
    { 
      name: 'Accounts', 
      path: '/accounts', 
      icon: AccountsIcon,
      accessName: null,
      showForRoles: ['all']
    },
    { 
      name: 'Help', 
      path: '/help', 
      icon: HelpIcon,
      accessName: null,
      showForRoles: ['all']
    },
  ]
  
  return items.filter(i => {
    if (i.accessName && !store.canAccess(i.accessName)) return false
    
    if (i.showForRoles.includes('all')) return true
    
    if (isBasicUser.value && i.showForRoles.includes('Basic User')) return true
    if (isManager.value && i.showForRoles.includes('Manager')) return true
    if (isAdmin.value && i.showForRoles.includes('Admin')) return true
    if (isComplianceOfficer.value && i.showForRoles.includes('Compliance Officer')) return true
    if (isTrainer.value && i.showForRoles.includes('Trainer')) return true
    if (isRND.value && i.showForRoles.includes('R&D')) return true
    if (isITOps.value && i.showForRoles.includes('IT Operations')) return true
    
    return false
  })
})

const allLinks = computed(() => {
  return [...menuLinks.value, ...otherLinks.value]
})

const notifications = ref([
  {
    id: 1,
    title: 'New Training Module Available',
    message: 'A new training module on "Data Security Best Practices" has been added to your training dashboard.',
    time: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
    read: false,
    type: 'info',
    category: 'Training',
    roles: ['all']
  },
  {
    id: 2,
    title: 'Access Request Approved',
    message: 'Your request for access to "Advanced Analytics Tools" has been approved by your manager.',
    time: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    read: false,
    type: 'success',
    category: 'Access',
    roles: ['Basic User', 'Manager']
  },
  {
    id: 3,
    title: 'Compliance Review Required',
    message: 'You have 3 pending compliance reviews that need your attention. Please review them by end of week.',
    time: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    read: false,
    type: 'warning',
    category: 'Compliance',
    roles: ['Manager', 'Admin', 'Compliance Officer']
  },
  {
    id: 4,
    title: 'System Maintenance Scheduled',
    message: 'Scheduled maintenance will occur on Saturday, 2:00 AM - 4:00 AM. Some services may be unavailable.',
    time: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    read: true,
    type: 'info',
    category: 'System',
    roles: ['all']
  },
  {
    id: 5,
    title: 'New Demo Available',
    message: 'Check out the latest demo showcasing our new AI-powered analytics features.',
    time: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    read: true,
    type: 'info',
    category: 'Demos',
    roles: ['Manager', 'Admin', 'Trainer', 'R&D']
  },
  {
    id: 6,
    title: 'Account Settings Updated',
    message: 'Your account security settings have been updated successfully.',
    time: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), // 4 days ago
    read: true,
    type: 'success',
    category: 'Account',
    roles: ['all']
  },
  {
    id: 7,
    title: 'Pending Access Requests',
    message: 'You have 5 pending access requests from team members that require your review.',
    time: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
    read: false,
    type: 'warning',
    category: 'Access',
    roles: ['Manager', 'Admin']
  },
  {
    id: 8,
    title: 'Training Completion Reminder',
    message: 'Don\'t forget to complete the "Workplace Safety" training module by the end of this month.',
    time: new Date(Date.now() - 12 * 60 * 60 * 1000), // 12 hours ago
    read: false,
    type: 'warning',
    category: 'Training',
    roles: ['Basic User', 'Manager']
  },
  {
    id: 9,
    title: 'New Tool Released',
    message: 'The new "Data Visualization Suite" tool is now available in your tools dashboard.',
    time: new Date(Date.now() - 18 * 60 * 60 * 1000), // 18 hours ago
    read: false,
    type: 'info',
    category: 'Tools',
    roles: ['all']
  },
  {
    id: 10,
    title: 'Compliance Issue Reported',
    message: 'A new compliance issue has been reported and requires immediate attention.',
    time: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
    read: false,
    type: 'error',
    category: 'Compliance',
    roles: ['Manager', 'Admin', 'Compliance Officer']
  }
])

const filteredNotifications = computed(() => {
  if (!store.state.user) return []
  
  const userRole = store.state.user.role
  const roleMatches = (notification) => {
    if (notification.roles.includes('all')) return true
    if (isBasicUser.value && notification.roles.includes('Basic User')) return true
    if (isManager.value && notification.roles.includes('Manager')) return true
    if (isAdmin.value && notification.roles.includes('Admin')) return true
    if (isComplianceOfficer.value && notification.roles.includes('Compliance Officer')) return true
    if (isTrainer.value && notification.roles.includes('Trainer')) return true
    if (isRND.value && notification.roles.includes('R&D')) return true
    if (isITOps.value && notification.roles.includes('IT Operations')) return true
    return false
  }
  
  return notifications.value
    .filter(roleMatches)
    .sort((a, b) => new Date(b.time) - new Date(a.time))
    .slice(0, 10) // Show latest 10
})

const unreadCount = computed(() => {
  return filteredNotifications.value.filter(n => !n.read).length
})

const formatTime = (date) => {
  const now = new Date()
  const diff = now - date
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)
  
  if (minutes < 1) return 'Just now'
  if (minutes < 60) return `${minutes}m ago`
  if (hours < 24) return `${hours}h ago`
  if (days < 7) return `${days}d ago`
  return date.toLocaleDateString()
}

const handleNotificationClick = (notification) => {
  notification.read = true
  if (notification.category === 'Training') {
    go('/training')
  } else if (notification.category === 'Access') {
    go('/access')
  } else if (notification.category === 'Compliance') {
    go('/compliance')
  }
  notificationOpen.value = false
}

const markAllAsRead = () => {
  filteredNotifications.value.forEach(notification => {
    notification.read = true
  })
}
</script>
